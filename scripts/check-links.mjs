// QA: every internal link and asset in dist/ must resolve to a built file,
// and every in-page #anchor must exist. Exits non-zero on any broken link.
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const pages = new Map();
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (e.name.endsWith('.html')) pages.set(p, await readFile(p, 'utf8'));
  }
}
await walk(DIST);

const exists = async (p) => { try { await stat(p); return true; } catch { return false; } };
const resolvePage = async (path) => {
  const clean = decodeURIComponent(path.replace(/\/$/, ''));
  for (const c of [join(DIST, clean), join(DIST, clean, 'index.html'), join(DIST, clean + '.html')]) {
    if (await exists(c) && !(await stat(c)).isDirectory()) return c;
  }
  return null;
};
const idsIn = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

let broken = 0, checked = 0;
const external = new Set();
for (const [file, html] of pages) {
  for (const m of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
    for (const raw of m[1].split(',').map((s) => s.trim().split(' ')[0])) {
      if (!raw || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('data:')) continue;
      if (/^https?:/.test(raw)) { external.add(raw); continue; }
      checked++;
      const [path, hash] = raw.split('#');
      const target = path ? await resolvePage(path) : file;
      if (!target) { broken++; console.log(`BROKEN  ${file.replace(DIST, '')} → ${raw}`); continue; }
      if (hash && target.endsWith('.html') && !idsIn(pages.get(target) ?? '').has(hash)) {
        broken++; console.log(`NO ANCHOR  ${file.replace(DIST, '')} → ${raw}`);
      }
    }
  }
}
console.log(`${pages.size} pages, ${checked} internal links checked, ${broken} broken.`);
console.log(`External links (${external.size}):\n  ` + [...external].sort().join('\n  '));
process.exit(broken ? 1 : 0);
