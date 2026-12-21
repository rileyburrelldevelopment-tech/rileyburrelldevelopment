// Sends visitors from a combined page's old address to its new home,
// keeping the section they were linking to where possible.
(() => {
  const root = document.documentElement;
  const map = JSON.parse(root.dataset.map || '{}');
  const hash = window.location.hash;
  const section = map[hash] || root.dataset.default || '';
  window.location.replace(root.dataset.target + section);
})();
