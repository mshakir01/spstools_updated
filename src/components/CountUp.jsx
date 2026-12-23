import { useEffect, useRef } from 'react';

const format = (n) => Math.round(n).toLocaleString('en-US');

/** Counts to `value`: from 0 when first seen, then from the last value on change. */
export default function CountUp({ value, duration = 1200 }) {
  const ref = useRef(null);
  const last = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame;
    const run = (from) => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        el.textContent = format(from + (value - from) * (1 - (1 - t) ** 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      tick(start);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (last.current !== value) run(last.current ?? 0);
      last.current = value;
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = format(value);
    };
  }, [value, duration]);

  return (
    <span className="count">
      <span className="sr-only">{format(value)}</span>
      <span ref={ref} aria-hidden="true">{format(value)}</span>
    </span>
  );
}
