// Apply the saved theme before the first paint.
try {
  if (localStorage.getItem('redline-theme') === 'light') document.documentElement.dataset.theme = 'light';
} catch {
  // Dark is the default when browser storage is unavailable.
}
