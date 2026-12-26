import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollReveals(container: HTMLElement | null) {
  if (!container) return () => {};

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) return () => {};

  const ctx = gsap.context(() => {
    const revealEls = gsap.utils.toArray<HTMLElement>('.gsap-reveal');
    revealEls.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    const staggerGroups = gsap.utils.toArray<HTMLElement>('.gsap-stagger-group');
    staggerGroups.forEach((group) => {
      const items = group.querySelectorAll('.gsap-stagger-item');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });
  }, container);

  return () => ctx.revert();
}
