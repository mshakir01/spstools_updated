import { useLayoutEffect, useEffect } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Reveals [data-reveal] blocks once, when 20% is visible.
 * Only blocks below the screen are hidden first, so nothing on screen flashes,
 * and without JavaScript everything stays visible.
 */
export function useReveal(key) {
  useIsoLayoutEffect(() => {
    const waiting = [...document.querySelectorAll('[data-reveal]')].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.dataset.state = 'in';
        observer.unobserve(target);
      }
    }, { threshold: 0.15 });

    for (const el of waiting) {
      el.dataset.state = 'wait';
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of waiting) delete el.dataset.state;
    };
  }, [key]);
}
