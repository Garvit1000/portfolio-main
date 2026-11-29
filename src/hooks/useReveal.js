import { useLayoutEffect } from 'react';

/* One-time scroll reveals, kept deliberately small.
   - One shared IntersectionObserver; each element is unobserved once shown.
   - Only opacity and transform move, so it stays on the compositor.
   - Only elements below the fold at load are hidden, so nothing visible flickers.
   - After the reveal the attributes are removed, so hover and press
     transitions on the element are untouched.
   - Off under reduced motion and without IntersectionObserver.

   Each group is [selector, stagger in ms between siblings of that group]. */
const GROUPS = [
  ['#experience .xp-side', 0],
  ['#experience .xp-stage', 0],
  ['#work header', 0],
  ['#work .work-tile', 70],
  ['#about .about-title', 0],
  ['#about .about-lead', 0],
  ['#about .about-tile', 80],
  ['#contact .contact__copy', 0],
  ['#contact .contact__foot', 0],
  ['#experience .xr-proof', 0],
];

const MAX_STAGGER = 280;
const DONE_AFTER = 1100; // longer than the slowest reveal (the dot grid ends ~900ms in)

export function useReveal() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fold = window.innerHeight;
    const timers = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target;
          io.unobserve(el);
          el.classList.add('is-in');
          const delay = parseFloat(el.style.getPropertyValue('--rd')) || 0;
          timers.push(
            setTimeout(() => {
              el.removeAttribute('data-reveal');
              el.classList.remove('is-in');
              el.style.removeProperty('--rd');
            }, delay + DONE_AFTER),
          );
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
    );

    for (const [selector, stagger] of GROUPS) {
      document.querySelectorAll(selector).forEach((el, i) => {
        if (el.getBoundingClientRect().top < fold) return; // already on screen: leave it
        el.setAttribute('data-reveal', '');
        if (stagger) el.style.setProperty('--rd', `${Math.min(i * stagger, MAX_STAGGER)}ms`);
        io.observe(el);
      });
    }

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        el.removeAttribute('data-reveal');
        el.classList.remove('is-in');
      });
    };
  }, []);
}
