import { useEffect } from 'react';

const SPEED = 32; // pixels per second
const EASING = 3.5; // how softly it stops and starts again

const wrap = (value, size) => ((value % size) + size) % size;

/**
 * Slides an endless row slowly. It eases to a stop on hover or keyboard focus,
 * highlights that item (or the middle one while moving), and can be dragged.
 * `people` is how many different items there are before the list repeats.
 */
export function useAutoSlide(frame, track, bar, people, first = 0) {
  useEffect(() => {
    const el = frame.current;
    const row = track.current;
    const items = [...row.children];
    const auto = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : SPEED;
    let pitch = 0; let itemWidth = 0; let x = null; let speed = auto; let time = 0; let loop = 0;
    let visible = false; let hovered = null; let held = false; let focused = false; let drag = null; let active = null;

    const render = () => {
      const period = (pitch * items.length) / 2; // the second half repeats the first
      x = wrap(x, period);
      row.style.setProperty('transform', `translate3d(${-x}px, 0, 0)`);
      const middle = (x + el.clientWidth / 2 - itemWidth / 2) / pitch;
      bar.current?.style.setProperty('transform', `translateX(${(wrap(middle - first, people) / people) * 250}%)`);
      const next = hovered ?? items[Math.round(middle) % items.length];
      if (next === active) return;
      active?.removeAttribute('data-active');
      next?.setAttribute('data-active', 'true');
      active = next;
    };

    const tick = (now) => {
      const dt = Math.min((now - time) / 1000, 0.05);
      time = now;
      const goal = held || focused ? 0 : auto;
      if (!drag) {
        speed += (goal - speed) * Math.min(EASING * dt, 1);
        x += speed * dt;
        render();
      }
      const resting = !drag && goal === 0 && Math.abs(speed) < 0.5;
      loop = visible && !resting ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!loop && visible) { time = performance.now(); loop = requestAnimationFrame(tick); } };

    const measure = () => {
      const middle = x === null ? first : (x + el.clientWidth / 2 - itemWidth / 2) / pitch;
      itemWidth = items[0].offsetWidth;
      pitch = items[1].offsetLeft - items[0].offsetLeft;
      x = middle * pitch + itemWidth / 2 - el.clientWidth / 2;
      render();
    };

    const over = (e) => {
      if (e.pointerType !== 'mouse' || drag) return;
      held = true;
      hovered = e.target.closest('li');
      render();
    };
    const leave = () => { if (drag) return; held = false; hovered = null; render(); wake(); };
    const down = (e) => {
      if (e.button !== 0) return;
      drag = { from: e.clientX, x, last: e.clientX, at: e.timeStamp };
      speed = 0;
      hovered = null;
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = 'true';
    };
    const move = (e) => {
      if (!drag) return;
      x = drag.x - (e.clientX - drag.from);
      const dt = Math.max((e.timeStamp - drag.at) / 1000, 0.008);
      speed = 0.7 * speed + 0.3 * ((drag.last - e.clientX) / dt);
      drag.last = e.clientX;
      drag.at = e.timeStamp;
      render();
    };
    const up = (e) => {
      if (!drag) return;
      if (e.timeStamp - drag.at > 80) speed = 0; // held still before letting go
      speed = Math.max(-1600, Math.min(1600, speed)); // the row glides on, then settles
      drag = null;
      held = e.pointerType === 'mouse' && el.matches(':hover');
      delete el.dataset.dragging;
      wake();
    };
    const key = (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      if (auto) { speed = step * pitch * EASING; wake(); } // glides about one person along
      else { x += step * pitch; render(); }
    };
    const focus = () => { focused = el.matches(':focus-visible'); };
    const blur = () => { focused = false; wake(); };

    const events = { pointerover: over, pointerleave: leave, pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, keydown: key, focus, blur };
    for (const [name, fn] of Object.entries(events)) el.addEventListener(name, fn);
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    const sized = new ResizeObserver(measure);
    measure();
    seen.observe(el);
    sized.observe(el);
    return () => {
      cancelAnimationFrame(loop); seen.disconnect(); sized.disconnect();
      for (const [name, fn] of Object.entries(events)) el.removeEventListener(name, fn);
    };
  }, [frame, track, bar, people, first]);
}
