import fs from 'node:fs/promises';
import path from 'node:path';

const endpoint = 'https://api.github.com/repos/Tobias30yt/nsharp-releases/releases?per_page=20';
const knownRelease = {
  status: 'available',
  tag: 'v0.1.3',
  name: 'N# Development Kit 0.1.3',
  url: 'https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.3',
  repository: 'Tobias30yt/nsharp-releases',
  assets: [
    { name: 'NSDK-0.1.3-windows-x86_64.zip', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.3/NSDK-0.1.3-windows-x86_64.zip', size: 631616, digest: 'sha256:18cc8f8f1fe9740907befc44c31c6fd9e2dd67c6b5038302d10c642710ecca2d' },
    { name: 'NSDK-0.1.3-windows-x86_64.zip.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.3/NSDK-0.1.3-windows-x86_64.zip.sha256', size: 96, digest: null },
    { name: 'NSharp-Setup-v0.1.3.msi', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.3/NSharp-Setup-v0.1.3.msi', size: 335872, digest: 'sha256:76e1ef6908cd92ffaaa550f9fc14db3cbe9b494da59fdc0a2ab909776d17a3ab' },
    { name: 'NSharp-Setup-v0.1.3.msi.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.3/NSharp-Setup-v0.1.3.msi.sha256', size: 91, digest: null },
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
