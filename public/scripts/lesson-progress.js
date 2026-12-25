const key = 'nsharp-course-v1';
const read = () => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } };
const save = (items) => localStorage.setItem(key, JSON.stringify(items));
const page = location.pathname.replace(/\/$/, '').split('/').pop();
const lessons = [...document.querySelectorAll('a[href*="/learn/"]')].map(a => a.getAttribute('href'));
const done = read();
if (location.pathname.includes('/learn/')) {
  const section = document.querySelector('.sl-markdown-content');
  if (section) {
    const box = document.createElement('section'); box.className = 'lesson-progress'; box.setAttribute('aria-label', 'Lesson progress');
    const button = document.createElement('button'); button.type = 'button'; button.setAttribute('aria-pressed', String(done.includes(page)));
    const output = document.createElement('output');
    const refresh = () => { button.textContent = done.includes(page) ? 'Completed ✓' : 'Mark lesson complete'; output.textContent = `${done.length} lesson${done.length === 1 ? '' : 's'} completed on this device`; };
    button.addEventListener('click', () => { const i = done.indexOf(page); if (i < 0) done.push(page); else done.splice(i, 1); save(done); button.setAttribute('aria-pressed', String(done.includes(page))); refresh(); });
    box.append(button, output); section.prepend(box); refresh();
  }
}
document.querySelectorAll('.sl-markdown-content ol li').forEach(item => {
  const answer = item.querySelector('strong');
  if (!answer) return;
  answer.hidden = true;
  const button = document.createElement('button'); button.type = 'button'; button.textContent = 'Show answer'; button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => { answer.hidden = !answer.hidden; button.textContent = answer.hidden ? 'Show answer' : 'Hide answer'; button.setAttribute('aria-expanded', String(!answer.hidden)); });
  item.append(' ', button);
});
document.querySelectorAll('[data-editor]').forEach(editor => {
  const field = editor.querySelector('[data-source]');
  editor.querySelector('[data-reset]')?.addEventListener('click', () => { field.value = field.dataset.original; field.focus(); });
  editor.querySelector('[data-copy]')?.addEventListener('click', async event => { await navigator.clipboard.writeText(field.value); event.currentTarget.textContent = 'Copied'; });
});
const releaseFeed = document.querySelector('[data-release-feed]');
if (releaseFeed) fetch('/releases.json').then(response => response.json()).then(data => {
  releaseFeed.replaceChildren();
  const heading = document.createElement('h2'); heading.textContent = data.status === 'available' ? `Latest release: ${data.name || data.tag}` : 'No public release was verified'; releaseFeed.append(heading);
  if (data.status === 'available') {
    const link = document.createElement('a'); link.href = data.url; link.textContent = 'View release notes'; releaseFeed.append(link);
    const list = document.createElement('ul'); for (const asset of data.assets || []) { const item = document.createElement('li'); const assetLink = document.createElement('a'); assetLink.href = asset.url; assetLink.textContent = asset.name; item.append(assetLink); if (asset.digest) item.append(` — ${asset.digest}`); list.append(item); } releaseFeed.append(list);
  } else { const message = document.createElement('p'); message.textContent = 'Release details could not be retrieved during this build. The verified source and artifact status above remains authoritative.'; releaseFeed.append(message); }
}).catch(() => { releaseFeed.textContent = 'Release metadata is not available in this build.'; });
document.querySelectorAll('.expressive-code pre').forEach(pre => { pre.tabIndex = 0; });
document.querySelectorAll('button[data-open-modal]').forEach(button => {
  button.removeAttribute('aria-label');
  const label = button.querySelector('span');
  label?.removeAttribute('aria-hidden');
  label?.classList.remove('sl-hidden');
});
