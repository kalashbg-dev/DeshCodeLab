// Rebuilds public/og-image.jpg. Run: node tools/og/build.mjs (needs Google Chrome and macOS sips).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const root = resolve(import.meta.dirname, '../..');
const url = (path) => pathToFileURL(join(root, path)).href;
const font = (family, file, weight) =>
  `@font-face{font-family:${family};font-weight:${weight};src:url(${url(`app/fonts/${file}-latin-${weight}-normal.woff2`)})}`;

const html = `<!doctype html><meta charset="utf-8"><style>
${font('Sans', 'schibsted-grotesk', 400)}${font('Sans', 'schibsted-grotesk', 700)}${font('Mono', 'ibm-plex-mono', 400)}
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; font-family: Sans; color: hsl(30 12% 10%);
  background: linear-gradient(hsl(35 15% 82% / .45) 1px, transparent 1px) 0 0 / 24px 24px,
    linear-gradient(90deg, hsl(35 15% 82% / .45) 1px, transparent 1px) 0 0 / 24px 24px, hsl(40 33% 96%); }
.text { position: absolute; left: 72px; top: 72px; bottom: 72px; width: 690px; border-left: 2px solid hsl(30 12% 10%);
  padding-left: 40px; display: flex; flex-direction: column; justify-content: space-between; }
.mono { font-family: Mono; font-size: 24px; color: hsl(191 70% 30%); }
h1 { font-size: 104px; line-height: .98; letter-spacing: -.02em; }
.role { font-size: 34px; margin-top: 26px; line-height: 1.3; }
.photo { position: absolute; right: 72px; top: 72px; width: 336px; height: 486px; padding: 12px;
  background: hsl(40 33% 98%); border: 1px solid hsl(35 15% 82%); }
.photo div { height: 100%; background: url(${url('public/profile.webp')}) center top / auto 110%; }
</style>
<div class="text">
  <p class="mono">DeshCode Lab</p>
  <div><h1>Kalashnikov<br>Bello</h1><p class="role">Data Analyst &amp;<br>Full Stack Web Developer</p></div>
  <p class="mono">deshcode.com</p>
</div>
<div class="photo"><div></div></div>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
writeFileSync(join(dir, 'og.html'), html);
execFileSync(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
  '--window-size=1200,630', `--screenshot=${join(dir, 'og.png')}`, pathToFileURL(join(dir, 'og.html')).href], { stdio: 'ignore' });
execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', join(dir, 'og.png'), '--out', join(root, 'public/og-image.jpg')], { stdio: 'ignore' });
