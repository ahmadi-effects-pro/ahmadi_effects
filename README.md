# Ahmadi Effects

Portfolio website for Ahmadi Effects: English at `/`, French at `/fr/`, Arabic at `/ar/`.
Built with Astro, Three.js (the 3D ring), GSAP and Lenis (scroll motion). It is a static site, so any host works.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:4321. `npm run build` writes the finished site to `dist/`.

## Add a project

1. Install ffmpeg once (`brew install ffmpeg` on a Mac), then prepare the video:

   ```bash
   npm run add-video -- "/path/to/my reel.mp4" my-reel --poster 4 --preview 2 --end 38
   ```

   Times are seconds: `--poster` picks the still, `--preview` the start of the silent 5 second loop, and `--end` cuts off an end card. `--start` and `--end` are optional.

2. Add a block with `slug: 'my-reel'` to `src/content/projects.ts`.

To replace a video, run step 1 again with the same slug. To reorder, move the blocks. To remove a project, delete its block and its folder in `public/media/`.
Use `wide: true` for 16:9 videos and `ring: true` to put a vertical clip in the 3D ring.

## Change other things

| What | Where |
| --- | --- |
| WhatsApp number, Instagram | `src/content/site.ts` |
| All text | `src/i18n/en.ts`, `fr.ts`, `ar.ts` |
| Arabic font | `src/fonts/` (see the README there) |
| Colours | top of `src/styles/global.css` |
| Before and after stills | `public/media/_grade/` |
| Link preview image | `public/og.jpg` (1200 × 630) |

## Put it online

On Cloudflare Pages, connect the repository, choose the Astro preset, build with `npm run build` and publish `dist`. Set `SITE_URL` to the site's address. Each file must stay under 25 MB. Vercel's free plan is for non-commercial sites only.
When you own a domain, set the environment variable `SITE_URL` (for example `https://example.com`) so Google and link previews use the right address.
