import { useEffect, useRef } from 'react';

interface UseScrollRevealOptions {
  threshold?: number;
  staggerDelay?: number;
}

export function useScrollReveal({
  threshold = 0.1,
  staggerDelay = 100
}: UseScrollRevealOptions = {}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reveals = Array.from(section.querySelectorAll<HTMLElement>('.scroll-reveal'));
    if (reveals.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(element => element.classList.add('revealed'));
      return;
    }

    const timeouts: number[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          reveals.forEach((element, index) => {
            timeouts.push(
              window.setTimeout(() => element.classList.add('revealed'), index * staggerDelay)
            );
          });

          observer.unobserve(entry.target);
        });
      },
      { threshold }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      timeouts.forEach(id => window.clearTimeout(id));
    };
  }, [threshold, staggerDelay]);

  return sectionRef;
}
