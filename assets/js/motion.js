(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const targets = document.querySelectorAll('.hero-copy, .portrait, .strip, .section-head, .card, .service, .about-photo, .about-copy, .swatches, .contact-inner, .case-head, .case-hero, .case-block, .case-figure, .proof-stats li, .proof-clients, .case-next, .process-step');

  // Mobile menu: close on link tap or Escape.
  document.querySelectorAll('.nav-panel a').forEach(a => {
    a.addEventListener('click', () => {
      const d = a.closest('details');
      if (d) d.open = false;
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('details.nav-toggle[open]').forEach(d => { d.open = false; });
  });

  // Hero video: preload="none", so nothing is fetched unless motion is allowed.
  const video = document.getElementById('hero-video');
  if (video) {
    video.muted = true;
    video.loop = true;
    video.setAttribute('playsinline', '');
    if (!reduce.matches) {
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    }
  }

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
