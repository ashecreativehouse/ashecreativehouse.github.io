(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const targets = document.querySelectorAll('.hero-copy, .portrait, .strip, .section-head, .card, .service, .about-photo, .about-copy, .swatches, .contact-inner');

  if (reduce.matches || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('reveal', 'is-in'));
    return;
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
    io.observe(el);
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
