import fs from 'node:fs/promises';
import path from 'node:path';

const endpoint = 'https://api.github.com/repos/Tobias30yt/nsharp-releases/releases?per_page=20';
const knownRelease = {
  status: 'available',
  tag: 'v0.1.0',
  name: 'N# Development Kit 0.1.0',
  url: 'https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.1.0',
  repository: 'Tobias30yt/nsharp-releases',
  assets: [
    { name: 'NSDK-0.1.0-windows-x86_64.zip', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.0/NSDK-0.1.0-windows-x86_64.zip', size: 525097, digest: 'sha256:f43d5f4df0d6b6783a5fc38f2d2ac81525c9644711e415152f4c313a110d9c0d' },
    { name: 'NSDK-0.1.0-windows-x86_64.zip.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.0/NSDK-0.1.0-windows-x86_64.zip.sha256', size: 96, digest: null },
    { name: 'NSharp-Setup-v0.1.0.msi', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.0/NSharp-Setup-v0.1.0.msi', size: 331776, digest: 'sha256:db140cc6e38339c2bd42e5811a2b9a43be3de6ade96feab7c044aebcd49190eb' },
    { name: 'NSharp-Setup-v0.1.0.msi.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.1.0/NSharp-Setup-v0.1.0.msi.sha256', size: 91, digest: null },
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
