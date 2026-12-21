import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import matter from 'gray-matter';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS = path.join(ROOT, 'posts');
const ART = path.join(ROOT, 'cover-art');
const FONT_CSS = path.join(ROOT, 'node_modules', '@fontsource', 'noto-sans-jp');
const WIDTH = 1200;
const HEIGHT = 630;

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  for (const c of candidates) {
    try {
      if (path.isAbsolute(c)) {
        if (fs.existsSync(c)) return c;
      } else {
        execFileSync(c, ['--version'], { stdio: 'ignore' });
        return c;
      }
    } catch {}
  }
  throw new Error('Chrome not found. Set CHROME_PATH to a Chrome or Chromium executable.');
}

function findArt(slug) {
  for (const ext of ['webp', 'png', 'jpg', 'jpeg']) {
    const p = path.join(ART, `${slug}.${ext}`);
    if (fs.existsSync(p)) return p;
  }
  const fallback = path.join(ART, 'default.webp');
  if (fs.existsSync(fallback)) {
    console.log(`No art for ${slug} in blog/cover-art; using default.webp.`);
    return fallback;
  }
  throw new Error(`No art found. Save the illustration as blog/cover-art/${slug}.webp (or .png/.jpg).`);
}

function splitTitle(fm) {
  if (Array.isArray(fm.coverTitle) && fm.coverTitle.length) {
    return { main: String(fm.coverTitle[0]), sub: fm.coverTitle.slice(1).map(String).join(' ') };
  }
  const title = String(fm.title || '');
  const bar = title.indexOf('｜');
  if (bar > 0) return { main: title.slice(0, bar), sub: title.slice(bar + 1) };
  const q = title.indexOf('？');
  if (q > 0 && q < title.length - 1) return { main: title.slice(0, q + 1), sub: title.slice(q + 1) };
  return { main: title, sub: '' };
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page(artUrl, main, sub) {
  const fonts = ['700', '900'].map((w) => `<link rel="stylesheet" href="${pathToFileURL(path.join(FONT_CSS, `${w}.css`)).href}">`).join('');
  return `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8">${fonts}<style>
html,body{margin:0;width:${WIDTH}px;height:${HEIGHT}px;overflow:hidden;background:#1A2659}
.c{position:relative;width:${WIDTH}px;height:${HEIGHT}px;background:url("${artUrl}") center/cover no-repeat}
.t{position:absolute;left:72px;top:0;bottom:0;width:600px;display:flex;flex-direction:column;justify-content:center;font-family:"Noto Sans JP",sans-serif;word-break:auto-phrase;line-break:strict}
.brand{font-size:22px;font-weight:700;letter-spacing:.06em;color:#F5C542;margin:0 0 22px}
.bar{width:64px;height:6px;border-radius:3px;background:#CC3D0A;margin:0 0 26px}
h1{margin:0;font-size:58px;line-height:1.3;font-weight:900;color:#fff;letter-spacing:.01em}
p{margin:22px 0 0;font-size:32px;line-height:1.45;font-weight:700;color:#FFE08A}
</style></head><body><div class="c"><div class="t"><div class="brand">Nipporia AI Academy</div><div class="bar"></div><h1>${esc(main)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div></div></body></html>`;
}

async function main() {
  const slug = process.argv[2];
  if (!slug) throw new Error('Usage: npm run cover -- <slug>');
  const dir = path.join(POSTS, slug);
  const file = path.join(dir, 'index.md');
  if (!fs.existsSync(file)) throw new Error(`Article not found: ${file}`);
  const { data } = matter(fs.readFileSync(file, 'utf8'));
  const { main: mainTitle, sub } = splitTitle(data);
  const art = findArt(slug);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-'));
  const artPng = path.join(tmp, 'art.png');
  await sharp(art).resize(WIDTH, HEIGHT, { fit: 'cover' }).png().toFile(artPng);
  const html = path.join(tmp, 'cover.html');
  fs.writeFileSync(html, page(pathToFileURL(artPng).href, mainTitle, sub));
  const shot = path.join(tmp, 'cover.png');
  execFileSync(findChrome(), [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', `--window-size=${WIDTH},${HEIGHT}`, '--virtual-time-budget=5000',
    `--screenshot=${shot}`, pathToFileURL(html).href,
  ], { stdio: 'ignore' });
  const out = path.join(dir, 'cover.webp');
  await sharp(shot).resize(WIDTH, HEIGHT, { fit: 'cover' }).webp({ quality: 82 }).toFile(out);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Wrote ${path.relative(process.cwd(), out)}`);
  console.log(`Title on the cover: ${mainTitle}${sub ? ` / ${sub}` : ''}`);
  if (data.image !== 'cover.webp') console.log('Set image: cover.webp and imageAlt in the front matter.');
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
