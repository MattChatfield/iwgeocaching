document.addEventListener('DOMContentLoaded', () => {
  const backToTopBtn = document.getElementById('backToTop');
  if (!backToTopBtn) return;

  const toggleButtonVisibility = () => {
    backToTopBtn.hidden = window.scrollY < 300;
  };

  window.addEventListener('scroll', toggleButtonVisibility, { passive: true });
  toggleButtonVisibility();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});