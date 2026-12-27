import gsap from 'gsap';
import { finePointer, reducedMotion } from './env';

/** A lime play button that follows the pointer over anything that opens a video. */
export function initCursor() {
  if (!finePointer || reducedMotion) return;
  const el = document.createElement('div');
  el.className = 'cursor';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M7 4.5v15a1 1 0 0 0 1.5.87l12.5-7.5a1 1 0 0 0 0-1.740L8.5 3.630A1 1 0 0 0 7 4.500Z"/></svg>';
  document.body.append(el);
  gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
  const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
  const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });
  let on = false;
  const set = (next: boolean) => {
    if (next === on) return;
    on = next;
    gsap.to(el, { scale: on ? 1 : 0, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
  };
  addEventListener('pointermove', (e) => {
    x(e.clientX); y(e.clientY);
    set(!!(e.target as Element).closest?.('[data-cursor], [data-ring].is-over'));
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => set(false));
  addEventListener('player', () => set(false));
}
