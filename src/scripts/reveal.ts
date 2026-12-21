// Scroll-triggered reveals. Content is visible without JS; this only adds motion.
document.documentElement.classList.add('reveal-ready');
// Portraits outside the hero reveal on scroll; the hero portrait is started by Hero.astro.
const items = document.querySelectorAll<HTMLElement>('[data-reveal], .mask-line:not(.hero .mask-line), [data-portrait]:not(.hero [data-portrait])');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduce || !('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('in'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      const delay = Number(el.dataset.delay || 0);
      if (delay) el.style.transitionDelay = `${delay}ms`;
      el.classList.add('in');
      revealObserver.unobserve(el);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  items.forEach((el) => revealObserver.observe(el));
  // Safety net: never leave content hidden (e.g. printing, odd layouts).
  window.addEventListener('beforeprint', () => items.forEach((el) => el.classList.add('in')));
}
