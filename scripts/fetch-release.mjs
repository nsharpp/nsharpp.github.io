import fs from 'node:fs/promises';
import path from 'node:path';

const endpoint = 'https://api.github.com/repos/Tobias30yt/nsharp-releases/releases?per_page=20';
const knownRelease = {
  status: 'available',
  tag: 'v0.1.5',
  name: 'N# Development Kit 0.1.5',
  url: 'https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.5',
  repository: 'Tobias30yt/nsharp-releases',
  assets: [
    { name: 'NSDK-0.1.5-windows-x86_64.zip', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.5/NSDK-0.1.5-windows-x86_64.zip', size: 637428, digest: 'sha256:0c9e71575cda9a24ed73a62325fa16eebf7d7a253f754b18e9b0f7e54131d8b1' },
    { name: 'NSDK-0.1.5-windows-x86_64.zip.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.5/NSDK-0.1.5-windows-x86_64.zip.sha256', size: 96, digest: 'sha256:4e0668f82949e1e967e7ddbbfa5dd0e30baf7cf7b21096be22f403cb9f45a4c4' },
    { name: 'NSharp-Setup-v0.1.5.msi', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.5/NSharp-Setup-v0.1.5.msi', size: 335872, digest: 'sha256:901827237e8be9249491efe304ef6bb553d9dce23b680ce221494280fa91227e' },
    { name: 'NSharp-Setup-v0.1.5.msi.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.5/NSharp-Setup-v0.1.5.msi.sha256', size: 91, digest: 'sha256:edd8367f21f7dc1fd08d8ddc6196f46d9ebcc535a1db0bc67c4ade5b72e339a9' },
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
