import { finePointer } from './env';
import { playPreview, stopPreview } from './previews';

export function initServices() {
  const track = document.querySelector<HTMLElement>('[data-services]')!;
  const clips = [...track.querySelectorAll<HTMLElement>('[data-service]')];
  let visible = false;

  const refresh = () => clips.forEach((clip) => {
    const video = clip.querySelector<HTMLVideoElement>('video[data-preview]');
    if (!video) return;
    if (visible && clip.classList.contains('is-active')) playPreview(video); else stopPreview(video);
  });
  const activate = (clip: HTMLElement) => {
    if (clip.classList.contains('is-active')) return;
    clips.forEach((c) => {
      c.classList.toggle('is-active', c === clip);
      c.querySelector('button')!.setAttribute('aria-expanded', String(c === clip));
    });
    refresh();
  };

  clips.forEach((clip) => {
    clip.querySelector('button')!.addEventListener('click', () => activate(clip));
    if (!finePointer) return;
    // A short wait, so crossing the row does not open every panel on the way.
    let timer = 0;
    clip.addEventListener('pointerenter', () => { timer = window.setTimeout(() => activate(clip), 140); });
    clip.addEventListener('pointerleave', () => clearTimeout(timer));
  });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; refresh(); }).observe(track);

  const compare = track.querySelector<HTMLElement>('[data-compare]')!;
  compare.querySelector('input')!.addEventListener('input', (e) =>
    compare.style.setProperty('--cut', `${(e.target as HTMLInputElement).value}%`));
}
