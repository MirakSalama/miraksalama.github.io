(() => {
  const root = document.documentElement;
  const pref = matchMedia('(prefers-color-scheme: light)');
  let selected;
  try { selected = localStorage.getItem('theme'); } catch {}
  function apply() {
    root.dataset.theme = selected || (pref.matches ? 'light' : 'dark');
    const button = document.getElementById('theme');
    if (button) button.setAttribute('aria-label', 'Switch to ' + (root.dataset.theme === 'dark' ? 'light' : 'dark') + ' theme');
  }
  apply();
  pref.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('theme').addEventListener('click', () => {
      selected = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', selected); } catch {}
      apply();
    });
  });
})();
