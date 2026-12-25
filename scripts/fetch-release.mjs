import fs from 'node:fs/promises';
import path from 'node:path';

const endpoint = 'https://api.github.com/repos/Tobias30yt/nsharp-releases/releases/latest';
let data = { status: 'unavailable', checkedAt: new Date().toISOString(), repository: 'Tobias30yt/nsharp-releases', assets: [] };
try {
  const response = await fetch(endpoint, { headers: { accept: 'application/vnd.github+json', 'user-agent': 'nsharp-docs-build' }, signal: AbortSignal.timeout(6000) });
  if (response.ok) {
    const release = await response.json();
    data = { status: 'available', tag: release.tag_name, name: release.name, url: release.html_url, checkedAt: new Date().toISOString(), assets: (release.assets || []).map(asset => ({ name: asset.name, url: asset.browser_download_url, size: asset.size, digest: asset.digest || null })) };
  } else data.reason = `GitHub release API returned HTTP ${response.status}`;
} catch (error) { data.reason = `Release lookup failed: ${error.message}`; }
const output = path.resolve('public/releases.json');
await fs.writeFile(output, JSON.stringify(data, null, 2) + '\n');
console.log(`Release metadata: ${data.status}${data.tag ? ` (${data.tag})` : ''}`);
