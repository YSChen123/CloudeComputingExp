const topbar = document.getElementById('topbar');

if (topbar) {
  const toggleTopbarState = () => {
    topbar.classList.toggle('is-scrolled', window.scrollY > 10);
  };

  toggleTopbarState();
  window.addEventListener('scroll', toggleTopbarState, { passive: true });
}
