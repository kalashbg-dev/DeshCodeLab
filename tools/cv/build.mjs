// Rebuilds both CV PDFs in public/assets. Run: node tools/cv/build.mjs (needs Google Chrome).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import content from './content.mjs';

const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const root = resolve(import.meta.dirname, '../..');
const url = (path) => pathToFileURL(join(root, path)).href;
const font = (family, file, weight) =>
  `@font-face{font-family:${family};font-weight:${weight};src:url(${url(`app/fonts/${file}-latin-${weight}-normal.woff2`)})}`;

const css = `
${font('Sans', 'schibsted-grotesk', 400)}${font('Sans', 'schibsted-grotesk', 700)}${font('Mono', 'ibm-plex-mono', 400)}
@page { size: Letter; margin: 13mm 15mm; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font: 9.4pt/1.42 Sans; color: hsl(30 12% 10%); -webkit-print-color-adjust: exact; }
a { color: inherit; text-decoration: none; }
header { display: flex; gap: 14pt; align-items: center; justify-content: space-between; border-bottom: 1.5pt solid hsl(30 12% 10%); padding-bottom: 9pt; }
h1 { font-size: 22pt; line-height: 1.05; letter-spacing: -.015em; }
.role { font-size: 11.5pt; color: hsl(191 70% 30%); margin: 3pt 0 6pt; }
.contact, .when, h2, .org { font-family: Mono; }
.contact { font-size: 7.8pt; color: hsl(30 8% 36%); }
.photo { width: 78pt; height: 78pt; flex: none; background: url(${url('tools/cv/photo.jpg')}) center / cover; }
h2 { font-weight: 400; font-size: 8.4pt; letter-spacing: .12em; text-transform: uppercase; color: hsl(191 70% 30%); border-bottom: .75pt solid hsl(35 15% 82%); padding-bottom: 2pt; margin: 11pt 0 6pt; break-after: avoid; }
.job { margin-bottom: 7pt; break-inside: avoid; }
.top { display: flex; justify-content: space-between; gap: 8pt; align-items: baseline; }
h3 { font-size: 9.8pt; }
.when { font-size: 7.8pt; white-space: nowrap; color: hsl(30 8% 36%); }
.org { font-size: 7.8pt; color: hsl(30 8% 36%); }
ul { padding-left: 10pt; margin-top: 1.5pt; }
li::marker { color: hsl(191 70% 30%); }
.rows p { margin-bottom: 2.5pt; }
.certs { break-before: page; }
.certs h2 { margin-top: 0; }
.certs img { display: block; width: 100%; height: 115mm; object-fit: contain; margin-bottom: 5mm; }
`;

const page = (t) => `<!doctype html><html lang="${t.lang}"><meta charset="utf-8"><title>CV - Kalashnikov Bello Gomez</title><style>${css}</style>
<header><div>
<h1>Kalashnikov Bello Gomez</h1>
<p class="role">${t.role}</p>
<p class="contact">+1 849 353 0709 · <a href="mailto:kalashbg.dev@gmail.com">kalashbg.dev@gmail.com</a> · <a href="https://www.deshcode.com">deshcode.com</a><br>
<a href="https://linkedin.com/in/kalashbg">linkedin.com/in/kalashbg</a> · <a href="https://github.com/kalashbg-dev">github.com/kalashbg-dev</a></p>
</div><div class="photo" role="img" aria-label="Kalashnikov Bello Gomez"></div></header>
${t.sections.map(([title, items]) => `<h2>${title}</h2>${items.map((item) => item.role
  ? `<div class="job"><div class="top"><h3>${item.role}</h3><span class="when">${item.when}</span></div><p class="org">${item.org}</p>${item.points ? `<ul>${item.points.map((p) => `<li>${p}</li>`).join('')}</ul>` : ''}</div>`
  : `<div class="rows"><p>${item}</p></div>`).join('')}`).join('')}
<section class="certs"><h2>${t.certificates}</h2>
<img src="${url('tools/cv/cert-data.jpg')}" alt="Talendig: Data Science, Python and Machine Learning, 2025">
<img src="${url('tools/cv/cert-fullstack.jpg')}" alt="Talendig: Full Stack Developer, 2024">
</section>
</html>`;

const dir = mkdtempSync(join(tmpdir(), 'cv-'));
for (const t of content) {
  const html = join(dir, `${t.lang}.html`);
  writeFileSync(html, page(t));
  execFileSync(CHROME, ['--headless', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files',
    `--print-to-pdf=${join(root, `public/assets/${t.lang.toUpperCase()}_CV_Kalashnikov_Bello_FS.pdf`)}`,
    pathToFileURL(html).href], { stdio: 'ignore' });
}
