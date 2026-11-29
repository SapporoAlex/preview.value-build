// Scroll animations: adds `is-visible` to [data-reveal] elements as soon as
// any part of them enters the viewport (like Divi's waypoints), which starts
// the CSS animation in src/styles/utilities/_reveal.scss. When it has
// finished, `is-revealed` removes the animation again so hover effects and
// the element's own transforms work normally (Divi does the same).

export function initReveal(): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || reduceMotion) {
    elements.forEach((el) => el.classList.add('is-visible', 'is-revealed'));
    return;
  }

  // Only hide elements once we know the observer will reveal them again.
  document.documentElement.classList.add('js-reveal');

  const finish = (el: HTMLElement) => el.classList.add('is-revealed');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        observer.unobserve(el); // animate once
        el.addEventListener('animationend', (e) => e.target === el && finish(el));
        el.classList.add('is-visible');
        // Fallback in case animationend never fires (e.g. tab in background).
        const style = getComputedStyle(el);
        const ms = (parseFloat(style.animationDuration) + parseFloat(style.animationDelay)) * 1000;
        window.setTimeout(() => finish(el), (Number.isFinite(ms) ? ms : 2000) + 100);
      });
    },
    { threshold: 0 },
  );

  elements.forEach((el) => observer.observe(el));
}
