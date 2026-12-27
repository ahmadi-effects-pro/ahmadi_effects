import type Lenis from 'lenis';
import { currentList } from './work';

interface Item { slug: string; wide: boolean; title: string; description: string; categories: string; link: string; full: string; poster: string }

export function initPlayer(lenis: Lenis | null) {
  const items = new Map((JSON.parse(document.getElementById('projects-data')!.textContent!) as Item[]).map((i) => [i.slug, i]));
  const dialog = document.querySelector<HTMLDialogElement>('[data-player]')!;
  const $ = <T extends Element>(name: string) => dialog.querySelector<T>(`[data-player-${name}]`)!;
  const video = dialog.querySelector('video')!;
  let current = '';

  const show = (slug: string) => {
    const item = items.get(slug);
    if (!item) return;
    current = slug;
    video.poster = item.poster;
    video.src = item.full;
    $('screen').classList.toggle('is-wide', item.wide);
    $('title').textContent = item.title;
    $('categories').textContent = item.categories;
    $('description').textContent = item.description;
    $<HTMLAnchorElement>('link').href = item.link;
    video.play().catch(() => { /* the visitor presses play */ });
  };
  const step = (by: number) => {
    const list = currentList.includes(current) ? currentList : [...items.keys()];
    show(list[(list.indexOf(current) + by + list.length) % list.length]);
  };
  const open = (slug: string) => {
    if (!dialog.open) dialog.showModal();
    lenis?.stop();
    show(slug);
    dispatchEvent(new CustomEvent('player', { detail: true }));
  };

  document.addEventListener('click', (e) => {
    const slug = (e.target as Element).closest<HTMLElement>('button[data-open]')?.dataset.open;
    if (slug && items.has(slug)) open(slug);
  });
  addEventListener('open-project', (e) => open((e as CustomEvent<string>).detail));
  $('close').addEventListener('click', () => dialog.close());
  $('previous').addEventListener('click', () => step(-1));
  $('next').addEventListener('click', () => step(1));
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    lenis?.start();
    dispatchEvent(new CustomEvent('player', { detail: false }));
  });
}
