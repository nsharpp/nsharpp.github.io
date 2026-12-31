import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { endpoint, repository, updateReleaseSnapshot } from '../scripts/release-snapshot.mjs';

const sha = body => `sha256:${createHash('sha256').update(body).digest('hex')}`;

function fixture(tag = 'v0.1.10') {
  const version = tag.slice(1);
  const zip = `NSDK-${version}-windows-x86_64.zip`;
  const msi = `NSharp-Setup-${tag}.msi`;
  const bodies = new Map();
  for (const name of [zip, msi]) {
    const body = Buffer.from(`verified binary contents for ${name}`);
    bodies.set(name, body);
    bodies.set(`${name}.sha256`, Buffer.from(`${sha(body).slice(7)}  ${name}\n`));
  }
  const assets = [...bodies].map(([name, body]) => ({
    name, browser_download_url: `https://github.com/${repository}/releases/download/${tag}/${name}`,
    size: body.length, digest: sha(body),
  }));
  const release = {
    tag_name: tag, name: `N# Development Kit ${version}`,
    html_url: `https://github.com/${repository}/releases/tag/${tag}`,
    published_at: '2026-12-31T12:00:00Z', draft: false, prerelease: false, assets,
  };
  const fetchImpl = async url => url === endpoint
    ? Response.json([release])
    : bodies.has(url.split('/').at(-1))
      ? new Response(bodies.get(url.split('/').at(-1)))
      : new Response('', { status: 404 });
  return { release, bodies, fetchImpl };
}

async function inTemporaryFile(run) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'nsharp-release-snapshot-'));
  try { await run(path.join(dir, 'releases.json')); }
  finally { await fs.rm(dir, { recursive: true, force: true }); }
}

test('API success validates four asset bytes and checksum contents before replacing snapshot', async () => {
  await inTemporaryFile(async file => {
    const input = fixture();
    const snapshot = await updateReleaseSnapshot({ file, fetchImpl: input.fetchImpl, now: '2026-12-31T12:01:00Z' });
    assert.equal(snapshot.tag, 'v0.1.10');
    assert.equal(snapshot.source, 'github-release-api');
    assert.equal(snapshot.assets.length, 4);
    for (const asset of snapshot.assets) assert.equal(asset.digest, sha(input.bodies.get(asset.name)));
    assert.deepEqual(JSON.parse(await fs.readFile(file, 'utf8')), snapshot);
  });
});

test('HTTP 403 retains the last complete snapshot and labels it cached', async () => {
  await inTemporaryFile(async file => {
    const original = await updateReleaseSnapshot({ file, fetchImpl: fixture().fetchImpl, now: '2026-12-31T12:01:00Z' });
    const cached = await updateReleaseSnapshot({ file, fetchImpl: async () => new Response('', { status: 403 }), now: '2026-12-31T13:00:00Z' });
    assert.equal(cached.tag, original.tag);
    assert.deepEqual(cached.assets, original.assets);
    assert.equal(cached.verifiedAt, original.verifiedAt);
    assert.equal(cached.source, 'cached');
    assert.match(cached.reason, /HTTP 403/);
    assert.deepEqual(JSON.parse(await fs.readFile(file, 'utf8')), cached);
  });
});

test('missing binary or checksum asset cannot replace a complete snapshot', async () => {
  await inTemporaryFile(async file => {
    const original = await updateReleaseSnapshot({ file, fetchImpl: fixture().fetchImpl });
    for (const missing of ['.zip', '.zip.sha256', '.msi', '.msi.sha256']) {
      const incomplete = fixture('v0.1.11');
      incomplete.release.assets = incomplete.release.assets.filter(asset => !asset.name.endsWith(missing));
      const cached = await updateReleaseSnapshot({ file, fetchImpl: incomplete.fetchImpl });
      assert.equal(cached.tag, original.tag);
      assert.equal(cached.source, 'cached');
      assert.match(cached.reason, /Missing or duplicate release asset/);
    }
  });
});

test('corrupt checksum contents cannot replace a verified snapshot', async () => {
  await inTemporaryFile(async file => {
    await updateReleaseSnapshot({ file, fetchImpl: fixture().fetchImpl });
    const corrupt = fixture('v0.1.11');
    const checksum = [...corrupt.bodies.keys()].find(name => name.endsWith('.zip.sha256'));
    corrupt.bodies.set(checksum, Buffer.from('not the published checksum'));
    const cached = await updateReleaseSnapshot({ file, fetchImpl: corrupt.fetchImpl });
    assert.equal(cached.tag, 'v0.1.10');
    assert.equal(cached.source, 'cached');
    assert.match(cached.reason, /mismatch/);
  });
});

test('failed lookup without a complete snapshot fails the build', async () => {
  await inTemporaryFile(async file => {
    await assert.rejects(updateReleaseSnapshot({ file, fetchImpl: async () => new Response('', { status: 403 }) }), /no verified complete snapshot/);
    await assert.rejects(fs.stat(file), { code: 'ENOENT' });
  });
});

test('an older API result never downgrades the verified snapshot', async () => {
  await inTemporaryFile(async file => {
    await updateReleaseSnapshot({ file, fetchImpl: fixture().fetchImpl });
    const cached = await updateReleaseSnapshot({ file, fetchImpl: fixture('v0.1.5').fetchImpl });
    assert.equal(cached.tag, 'v0.1.10');
    assert.equal(cached.source, 'cached');
  });
});
