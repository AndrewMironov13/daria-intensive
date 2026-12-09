(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !motion.matches) {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01 });
    items.forEach(item => observer.observe(item));
    document.documentElement.classList.add('js-reveal');
    motion.addEventListener('change', event => {
      if (event.matches) document.documentElement.classList.remove('js-reveal');
    });
  }
  const carousel = document.querySelector('.carousel');
  document.querySelectorAll('[data-direction]').forEach(button => {
    button.addEventListener('click', () => {
      const card = carousel.querySelector('.review');
      const gap = parseFloat(getComputedStyle(carousel).gap) || 0;
      carousel.scrollBy({ left: Number(button.dataset.direction) * (card.getBoundingClientRect().width + gap), behavior: motion.matches ? 'auto' : 'smooth' });
    });
  });
})();
