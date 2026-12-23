import { useEffect } from 'react';

/** Moves a layer a few pixels with the mouse, easing towards it. Stops when still or off screen. */
export function usePointerDrift(area, layer, distance = 14) {
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const el = area.current;
    const goal = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      now.x += (goal.x - now.x) * 0.06;
      now.y += (goal.y - now.y) * 0.06;
      layer.current?.style.setProperty('transform', `translate3d(${now.x.toFixed(2)}px, ${now.y.toFixed(2)}px, 0)`);
      const moving = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.05;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const aim = (x, y) => { goal.x = x; goal.y = y; frame ||= requestAnimationFrame(tick); };
    const move = (e) => aim((0.5 - e.clientX / window.innerWidth) * 2 * distance, (0.5 - e.clientY / window.innerHeight) * 2 * distance);
    const leave = () => aim(0, 0);

    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [area, layer, distance]);
}
