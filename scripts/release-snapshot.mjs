import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export const repository = 'Tobias30yt/nsharp-releases';
export const endpoint = `https://api.github.com/repos/${repository}/releases?per_page=20`;
export const snapshotPath = path.resolve('public/releases.json');

const digestPattern = /^sha256:[0-9a-f]{64}$/;
const tagPattern = /^v(\d+)\.(\d+)\.(\d+)$/;
const maxAssetBytes = 128 * 1024 * 1024;

function requiredNames(tag) {
  const version = tag.slice(1);
  const zip = `NSDK-${version}-windows-x86_64.zip`;
  const msi = `NSharp-Setup-${tag}.msi`;
  return [zip, `${zip}.sha256`, msi, `${msi}.sha256`];
}

function expectedAssetUrl(tag, name) {
  return `https://github.com/${repository}/releases/download/${tag}/${name}`;
}

function validateAssets(tag, assets) {
  if (!Array.isArray(assets)) throw new Error('Release assets are missing');
  const names = requiredNames(tag);
  return names.map(name => {
    const matches = assets.filter(asset => asset?.name === name);
    if (matches.length !== 1) throw new Error(`Missing or duplicate release asset: ${name}`);
    const asset = matches[0];
    if (asset.url !== expectedAssetUrl(tag, name) ||
        !Number.isSafeInteger(asset.size) || asset.size <= 0 || asset.size > maxAssetBytes ||
        !digestPattern.test(asset.digest)) {
      throw new Error(`Invalid release asset metadata: ${name}`);
    }
    return { name, url: asset.url, size: asset.size, digest: asset.digest };
  });
}

export function validateSnapshot(snapshot) {
  if (snapshot?.status !== 'available' || !tagPattern.test(snapshot.tag) ||
      snapshot.repository !== repository ||
      snapshot.url !== `https://github.com/${repository}/releases/tag/${snapshot.tag}` ||
      typeof snapshot.name !== 'string' || !snapshot.name.trim() ||
      typeof snapshot.verifiedAt !== 'string' || !Number.isFinite(Date.parse(snapshot.verifiedAt))) {
    throw new Error('No verified complete release snapshot is available');
  }
  return { ...snapshot, assets: validateAssets(snapshot.tag, snapshot.assets) };
}

function compareTags(left, right) {
  const a = tagPattern.exec(left).slice(1).map(Number);
  const b = tagPattern.exec(right).slice(1).map(Number);
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return Math.sign(a[i] - b[i]);
  return 0;
}

async function fetchResponse(url, fetchImpl) {
  const response = await fetchImpl(url, {
    headers: { accept: 'application/vnd.github+json', 'user-agent': 'nsharp-docs-build' },
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`${url === endpoint ? 'GitHub release API' : 'Release asset'} returned HTTP ${response.status}`);
  return response;
}

async function hashAsset(asset, fetchImpl, retainBody = false) {
  const response = await fetchResponse(asset.url, fetchImpl);
  if (!response.body) throw new Error(`Empty response for ${asset.name}`);
  const hash = createHash('sha256');
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > asset.size || size > maxAssetBytes) throw new Error(`Oversized asset: ${asset.name}`);
    hash.update(chunk);
    if (retainBody) chunks.push(chunk);
  }
  if (size !== asset.size || `sha256:${hash.digest('hex')}` !== asset.digest) {
    throw new Error(`Asset size or SHA-256 mismatch: ${asset.name}`);
  }
  return retainBody ? Buffer.concat(chunks).toString('utf8') : null;
}

async function validateRelease(release, fetchImpl, now) {
  const tag = release?.tag_name;
  if (!tagPattern.test(tag) || release.draft || release.prerelease ||
      release.html_url !== `https://github.com/${repository}/releases/tag/${tag}`) {
    throw new Error('Latest GitHub release has invalid identity');
  }
  const assets = validateAssets(tag, (release.assets || []).map(asset => ({
    name: asset.name, url: asset.browser_download_url, size: asset.size, digest: asset.digest,
  })));
  for (const asset of assets) {
    const body = await hashAsset(asset, fetchImpl, asset.name.endsWith('.sha256'));
    if (body !== null) {
      const binary = assets.find(item => `${item.name}.sha256` === asset.name);
      const expectedLine = `${binary.digest.slice(7)}  ${binary.name}`;
      if (body.trimEnd() !== expectedLine) throw new Error(`Checksum file does not match ${binary.name}`);
    }
  }
  return {
    status: 'available', tag, name: release.name?.trim() || `N# Development Kit ${tag.slice(1)}`,
    url: release.html_url, repository, verifiedAt: now, checkedAt: now,
    source: 'github-release-api', assets,
  };
}

async function readCached(file) {
  try { return validateSnapshot(JSON.parse(await fs.readFile(file, 'utf8'))); }
  catch { return null; }
}

export async function updateReleaseSnapshot({
  file = snapshotPath, fetchImpl = fetch, now = new Date().toISOString(), api = endpoint,
} = {}) {
  const cached = await readCached(file);
  let snapshot;
  try {
    const response = await fetchImpl(api, {
      headers: { accept: 'application/vnd.github+json', 'user-agent': 'nsharp-docs-build' },
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`GitHub release API returned HTTP ${response.status}`);
    const releases = await response.json();
    if (!Array.isArray(releases)) throw new Error('GitHub release API returned invalid JSON');
    const candidates = releases.filter(item => !item.draft && !item.prerelease);
    candidates.sort((a, b) => Date.parse(b.published_at || b.created_at) - Date.parse(a.published_at || a.created_at));
    if (!candidates.length) throw new Error('GitHub release API returned no published releases');
    snapshot = await validateRelease(candidates[0], fetchImpl, now);
    if (cached && compareTags(snapshot.tag, cached.tag) < 0) {
      throw new Error('GitHub release API returned an older release than the verified snapshot');
    }
  } catch (error) {
    if (!cached) throw new Error(`Release lookup failed and no verified complete snapshot exists: ${error.message}`);
    snapshot = { ...cached, source: 'cached', checkedAt: now, reason: error.message };
  }
  validateSnapshot(snapshot);
  const temporary = `${file}.${process.pid}.tmp`;
  await fs.writeFile(temporary, JSON.stringify(snapshot, null, 2) + '\n');
  try { await fs.rename(temporary, file); }
  catch (error) { await fs.rm(temporary, { force: true }); throw error; }
  return snapshot;
}
