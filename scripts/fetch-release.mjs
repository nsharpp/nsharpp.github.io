import fs from 'node:fs/promises';
import path from 'node:path';

const endpoint = 'https://api.github.com/repos/Tobias30yt/nsharp-releases/releases?per_page=20';
const knownRelease = {
  status: 'available',
  tag: 'v0.1.2',
  name: 'N# Development Kit 0.1.2',
  url: 'https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.2',
  repository: 'Tobias30yt/nsharp-releases',
  assets: [
    { name: 'NSDK-0.1.2-windows-x86_64.zip', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.2/NSDK-0.1.2-windows-x86_64.zip', size: 537321, digest: 'sha256:4d2868a133fb4ad9078c57e85f037c6e227ad3ea4da6f21de6840978dad3eb4e' },
    { name: 'NSDK-0.1.2-windows-x86_64.zip.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.2/NSDK-0.1.2-windows-x86_64.zip.sha256', size: 96, digest: null },
    { name: 'NSharp-Setup-v0.1.2.msi', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.2/NSharp-Setup-v0.1.2.msi', size: 331776, digest: 'sha256:91bd948af9ac7816b2d1686299b6c50a78caed579ad97c74a5e554eeb3d27c99' },
    { name: 'NSharp-Setup-v0.1.2.msi.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.2/NSharp-Setup-v0.1.2.msi.sha256', size: 91, digest: null },
  ],
};
let data = { ...knownRelease, checkedAt: new Date().toISOString(), source: 'verified-fallback' };
try {
  const response = await fetch(endpoint, { headers: { accept: 'application/vnd.github+json', 'user-agent': 'nsharp-docs-build' }, signal: AbortSignal.timeout(6000) });
  if (response.ok) {
    const releases = await response.json();
    const release = releases.filter(item => !item.draft).sort((a, b) => Date.parse(b.published_at || b.created_at) - Date.parse(a.published_at || a.created_at))[0];
    if (release) data = { status: 'available', tag: release.tag_name, name: release.name, url: release.html_url, checkedAt: new Date().toISOString(), source: 'github-release-api', assets: (release.assets || []).map(asset => ({ name: asset.name, url: asset.browser_download_url, size: asset.size, digest: asset.digest || null })) };
    else data.reason = 'No published GitHub release was returned';
  } else data.reason = `GitHub release API returned HTTP ${response.status}`;
} catch (error) { data.reason = `Release lookup failed: ${error.message}`; }
const output = path.resolve('public/releases.json');
await fs.writeFile(output, JSON.stringify(data, null, 2) + '\n');
console.log(`Release metadata: ${data.status}${data.tag ? ` (${data.tag})` : ''}`);
