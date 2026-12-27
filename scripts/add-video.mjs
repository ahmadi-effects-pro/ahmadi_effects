#!/usr/bin/env node
// Turns an exported edit into the four web files a project needs.
//
//   npm run add-video -- "~/Desktop/projects/my reel.mp4" my-reel --poster 4 --preview 2 --end 38
//
// Writes to public/media/<slug>/:
//   full.mp4        720p on the short side, with sound, for the player
//   preview.mp4     5 second silent loop, for hover and the 3D ring
//   poster.webp     the still shown on the card
//   poster-sm.webp  smaller still for phones and 3D
//
// Times are seconds in the original file. Needs ffmpeg (brew install ffmpeg).
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';

const { positionals: [input, slug], values: opt } = parseArgs({
  allowPositionals: true,
  options: {
    start: { type: 'string', default: '0' },
    end: { type: 'string' },
    poster: { type: 'string', default: '1' },
    preview: { type: 'string', default: '1' },
  },
});

if (!input || !slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: npm run add-video -- <file> <slug-in-lowercase> [--start s] [--end s] [--poster s] [--preview s]');
  process.exit(1);
}
if (!existsSync(input)) {
  console.error(`File not found: ${input}`);
  process.exit(1);
}

const out = fileURLToPath(new URL(`../public/media/${slug}/`, import.meta.url));
mkdirSync(out, { recursive: true });

const ffmpeg = (...args) => {
  const run = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args.map(String)], { stdio: ['ignore', 'inherit', 'inherit'] });
  if (run.error) { console.error('ffmpeg is not installed. On a Mac: brew install ffmpeg'); process.exit(1); }
  if (run.status) process.exit(run.status);
};
// Scales the short side, so 9:16 and 16:9 both work.
const short = (px) => `scale='if(lt(iw,ih),${px},-2)':'if(lt(iw,ih),-2,${px})':flags=lanczos`;
const web = ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];

const start = Number(opt.start);
const length = opt.end ? Number(opt.end) - start : null;
const fade = length ? 0.35 : 0;
const vf = [short(720), 'fps=30', fade && `fade=t=out:st=${length - fade}:d=${fade}`].filter(Boolean).join(',');
const af = fade ? ['-af', `afade=t=out:st=${length - fade}:d=${fade}`] : [];

ffmpeg('-ss', start, '-i', input, ...(length ? ['-t', length] : []), '-map', '0:v:0', '-map', '0:a:0?',
  '-vf', vf, ...af, ...web, '-preset', 'medium', '-crf', '25', '-maxrate', '2200k', '-bufsize', '4400k',
  '-c:a', 'aac', '-b:a', '128k', '-ac', '2', `${out}full.mp4`);
ffmpeg('-ss', opt.preview, '-i', input, '-t', '5', '-an', '-vf', `${short(480)},fps=25`,
  ...web, '-preset', 'slow', '-crf', '29', '-maxrate', '800k', '-bufsize', '1600k', `${out}preview.mp4`);
ffmpeg('-ss', opt.poster, '-i', input, '-frames:v', '1', '-vf', short(720), '-quality', '80', `${out}poster.webp`);
ffmpeg('-ss', opt.poster, '-i', input, '-frames:v', '1', '-vf', short(360), '-quality', '76', `${out}poster-sm.webp`);

console.log(`${slug}: full.mp4 is ${(statSync(`${out}full.mp4`).size / 1e6).toFixed(1)} MB. Now add "${slug}" to src/content/projects.ts`);
