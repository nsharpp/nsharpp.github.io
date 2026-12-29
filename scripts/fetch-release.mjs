import fs from 'node:fs/promises';
import path from 'node:path';

const endpoint = 'https://api.github.com/repos/Tobias30yt/nsharp-releases/releases?per_page=20';
const knownRelease = {
  status: 'available',
  tag: 'v0.1.4',
  name: 'N# Development Kit 0.1.4',
  url: 'https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.4',
  repository: 'Tobias30yt/nsharp-releases',
  assets: [
    { name: 'NSDK-0.1.4-windows-x86_64.zip', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.4/NSDK-0.1.4-windows-x86_64.zip', size: 638759, digest: 'sha256:d0f09676cff396a7df83e4bd3c09e7ba4f03cd6d96f9ef63f7b93a1fd0308b4a' },
    { name: 'NSDK-0.1.4-windows-x86_64.zip.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.4/NSDK-0.1.4-windows-x86_64.zip.sha256', size: 96, digest: 'sha256:c91bd098d4cdfb7a1507d23399804f8089490a1764d2b59005556a34012b07c6' },
    { name: 'NSharp-Setup-v0.1.4.msi', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.4/NSharp-Setup-v0.1.4.msi', size: 335872, digest: 'sha256:f37c8d0d16464aed821dfd249668b1e6fd48151678c70e0ac9964af257152051' },
    { name: 'NSharp-Setup-v0.1.4.msi.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.4/NSharp-Setup-v0.1.4.msi.sha256', size: 91, digest: 'sha256:9cbaf0281a30d55c2e50b5e37f0e9856b7daafce9c6e853e33dc5ce7fecd0176' },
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
