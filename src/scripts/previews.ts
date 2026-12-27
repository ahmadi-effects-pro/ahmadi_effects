import { allowPreviews } from './env';

/** Loads a silent preview loop the first time it is needed, then plays it. */
export function playPreview(video: HTMLVideoElement) {
  if (!allowPreviews) return;
  if (!video.src) video.src = video.dataset.preview!;
  video.dataset.wanted = '1';
  video.play().then(() => {
    if (video.dataset.wanted) video.parentElement?.classList.add('is-playing');
    else video.pause();
  }).catch(() => { /* autoplay refused: the still image stays */ });
}

export function stopPreview(video: HTMLVideoElement) {
  delete video.dataset.wanted;
  video.parentElement?.classList.remove('is-playing');
  video.pause();
}
