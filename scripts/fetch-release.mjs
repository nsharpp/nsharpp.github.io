import fs from 'node:fs/promises';
import path from 'node:path';

const endpoint = 'https://api.github.com/repos/Tobias30yt/nsharp-releases/releases?per_page=20';
const knownRelease = {
  status: 'available',
  tag: 'v0.0.7-alpha',
  name: 'N# Development Kit 0.0.7-alpha',
  url: 'https://github.com/Tobias30yt/nsharp-releases/releases/tag/v0.0.7-alpha',
  repository: 'Tobias30yt/nsharp-releases',
  assets: [
    { name: 'NSDK-0.0.7-alpha-windows-x86_64.zip', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.0.7-alpha/NSDK-0.0.7-alpha-windows-x86_64.zip', size: 465587, digest: 'sha256:6129914f88f1b67ea67b611e3a253c8493e12dcbcc7503412b72a07f83e50eb1' },
    { name: 'NSDK-0.0.7-alpha-windows-x86_64.zip.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.0.7-alpha/NSDK-0.0.7-alpha-windows-x86_64.zip.sha256', size: 102, digest: null },
    { name: 'NSharp-Setup-v0.0.7-alpha.msi', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.0.7-alpha/NSharp-Setup-v0.0.7-alpha.msi', size: 331776, digest: 'sha256:272afeff8ed1e382a161d1511cebe5b8f4e37b294ea2bcc0ecac4dbea7119b50' },
    { name: 'NSharp-Setup-v0.0.7-alpha.msi.sha256', url: 'https://github.com/Tobias30yt/nsharp-releases/releases/download/v0.0.7-alpha/NSharp-Setup-v0.0.7-alpha.msi.sha256', size: 97, digest: null },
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
