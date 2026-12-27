import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { finePointer, reducedMotion } from './env';
import { initHeader } from './header';
import { initWork } from './work';
import { initPlayer } from './player';
import { initServices } from './services';
import { initCursor } from './cursor';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
if (!reducedMotion) {
  lenis = new Lenis({ anchors: true, lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

initHeader();
initWork(() => ScrollTrigger.refresh());
initPlayer(lenis);
initServices();
initCursor();

// ── Hero: scrolling lifts the camera over the ring and drops it inside ──────
const progress = { value: 0 };
if (!reducedMotion) {
  ScrollTrigger.create({
    trigger: '[data-hero]', start: 'top top', end: 'bottom bottom',
    onUpdate: (self) => { progress.value = self.progress; },
  });
  gsap.timeline({ scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom bottom', scrub: true } })
    .to('[data-hero-copy]', { y: -90, autoAlpha: 0, duration: 0.32, ease: 'none' }, 0.04)
    .to('[data-hero-shade]', { autoAlpha: 0, duration: 0.3, ease: 'none' }, 0.08)
    .fromTo('[data-hero-inside]', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.16, ease: 'none' }, 0.72)
    .to({}, { duration: 0.12 }, 0.88);

  // About: the statement lights up as it is read, and the wall slides behind it.
  gsap.fromTo('[data-statement] span', { opacity: 0.2 }, {
    opacity: 1, stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: '[data-statement]', start: 'top 82%', end: 'bottom 55%', scrub: true },
  });
  gsap.utils.toArray<HTMLElement>('[data-wall]').forEach((col) => {
    const dir = Number(col.dataset.wall);
    gsap.fromTo(col, { yPercent: dir > 0 ? -28 : 0 }, {
      yPercent: dir > 0 ? 0 : -28, ease: 'none',
      scrollTrigger: { trigger: '[data-about]', start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  // Contact: the lime panel opens to full width.
  gsap.fromTo('[data-contact] > div', { clipPath: 'inset(12% 9% 0% 9% round 56px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 40px)', ease: 'none',
    scrollTrigger: { trigger: '[data-contact]', start: 'top 95%', end: 'clamp(top 30%)', scrub: true },
  });
}

document.fonts.ready.then(() => ScrollTrigger.refresh());

// ── 3D is loaded after the page is usable ───────────────────────────────────
const ring = document.querySelector<HTMLElement>('[data-ring]')!;
const start = () => import('./ring')
  .then(({ createRing }) => createRing(ring, progress, { reducedMotion, finePointer }))
  .catch(() => ring.classList.add('is-static'));
if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
