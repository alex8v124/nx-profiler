'use client';

import { useEffect } from 'react';

export default function ScrollAnimations() {
  useEffect(() => {
    const selector =
      '.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right, .animate-on-scroll-scale';
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));

    const revealPassedOrVisible = () => {
      const viewportBottom = window.innerHeight + 60;
      elements.forEach((el) => {
        if (el.classList.contains('visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportBottom) {
          el.classList.add('visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '60px 0px 40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    revealPassedOrVisible();

    window.addEventListener('scroll', revealPassedOrVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealPassedOrVisible);
    };
  }, []);

  return null;
}
