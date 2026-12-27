import { finePointer, reducedMotion } from './env';
import { playPreview, stopPreview } from './previews';

const FIRST = 6;

/** Slugs currently in the grid's filter, in order. The player steps through these. */
export let currentList: string[] = [];

export function initWork(onChange: () => void) {
  const root = document.querySelector<HTMLElement>('[data-work]')!;
  const cards = [...root.querySelectorAll<HTMLElement>('[data-card]')];
  const filters = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const more = root.querySelector<HTMLElement>('[data-more]')!;
  let filter = 'all';
  let expanded = false;

  const apply = () => {
    const matches = cards.filter((c) => filter === 'all' || c.dataset.categories!.split(' ').includes(filter));
    currentList = matches.map((c) => c.dataset.card!);
    const shown = new Set(filter === 'all' && !expanded ? matches.slice(0, FIRST) : matches);
    cards.forEach((c) => { c.hidden = !shown.has(c); });
    filters.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.filter === filter)));
    more.hidden = shown.size === matches.length;
    onChange();
  };
  const change = () => {
    if (!reducedMotion && document.startViewTransition) document.startViewTransition(apply);
    else apply();
  };

  filters.forEach((f) => f.addEventListener('click', () => { filter = f.dataset.filter!; change(); }));
  more.querySelector('button')!.addEventListener('click', () => {
    expanded = true;
    change();
    // Keep keyboard users in place: move focus to the first new card.
    setTimeout(() => cards[FIRST]?.querySelector('button')?.focus({ preventScroll: true }), 60);
  });
  apply();

  for (const card of cards) {
    const video = card.querySelector('video')!;
    const button = card.querySelector('button')!;
    button.addEventListener('focus', () => { if (button.matches(':focus-visible')) playPreview(video); });
    button.addEventListener('blur', () => stopPreview(video));
    if (!finePointer) continue;
    const frame = card.querySelector<HTMLElement>('[data-tilt]')!;
    button.addEventListener('pointerenter', () => playPreview(video));
    button.addEventListener('pointerleave', () => { stopPreview(video); frame.removeAttribute('style'); });
    if (reducedMotion) continue;
    button.addEventListener('pointermove', (e) => {
      const r = button.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.setProperty('--ry', `${x * 13}deg`);
      frame.style.setProperty('--rx', `${y * -8}deg`);
      frame.style.setProperty('--px', `${x * -10}px`);
      frame.style.setProperty('--py', `${y * -10}px`);
    });
  }

  // Touch screens have no hover, so the cards crossing the middle of the screen play.
  if (!finePointer) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const video = e.target.querySelector('video')!;
      if (e.isIntersecting) playPreview(video); else stopPreview(video);
    }), { rootMargin: '-42% 0px -42% 0px' });
    cards.forEach((c) => io.observe(c));
  }
}
