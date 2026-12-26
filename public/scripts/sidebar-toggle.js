const root = document.documentElement;
const headerControls = document.querySelector('.header .right-group');

if (root.hasAttribute('data-has-sidebar') && headerControls) {
  const storageKey = 'nsharp-sidebar-hidden-v1';
  let hidden = false;
  try {
    hidden = localStorage.getItem(storageKey) === 'true';
  } catch {}

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'sidebar-toggle print:hidden';
  button.setAttribute('aria-controls', 'starlight__sidebar');

  const render = () => {
    root.toggleAttribute('data-sidebar-hidden', hidden);
    button.setAttribute('aria-expanded', String(!hidden));
    button.setAttribute('aria-label', hidden ? 'Show sidebar' : 'Hide sidebar');
    button.textContent = hidden ? 'Show sidebar' : 'Hide sidebar';
  };

  button.addEventListener('click', () => {
    hidden = !hidden;
    render();
    try {
      localStorage.setItem(storageKey, String(hidden));
    } catch {}
  });

  headerControls.prepend(button);
  render();
}
