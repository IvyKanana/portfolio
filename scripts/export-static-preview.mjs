// Builds a self-contained preview of the site in dist-preview/ that works
// from any sub-path or straight from disk: every root-relative URL is
// rewritten to a relative one, and directory links point at index.html.
// The contact form is replaced with a note, because only the deployed
// site (Netlify Forms) can deliver messages.
//
//   npm run build && node scripts/export-static-preview.mjs
import { cp, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join, relative, dirname, posix } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SRC = join(root, 'dist');
const OUT = join(root, 'dist-preview');

await rm(OUT, { recursive: true, force: true });
await cp(SRC, OUT, { recursive: true });
await rm(join(OUT, '_headers'), { force: true });
// Hosts that reserve names starting with "_" won't accept /_astro, so serve bundles from /assets.
await rename(join(OUT, '_astro'), join(OUT, 'assets'));
// The artifact host can't review AVIF or PDF files, and a version containing one
// won't open for viewers outside the owner's organisation. Ship WebP/JPEG only.
await rm(join(OUT, 'cv'), { recursive: true, force: true });
for (const f of await readdir(join(OUT, 'assets'))) if (f.endsWith('.avif')) await rm(join(OUT, 'assets', f));

async function* files(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else yield p;
  }
}

const all = [];
for await (const f of files(OUT)) all.push(relative(OUT, f).split('\\').join('/'));
const fileSet = new Set(all);

function target(url) {
  const [pathAndQuery, hash = ''] = url.split('#');
  const path = pathAndQuery.split('?')[0];
  let t = path.replace(/^\//, '').replace(/^_astro\//, 'assets/');
  if (t === '' || t.endsWith('/')) t += 'index.html';
  else if (!fileSet.has(t) && fileSet.has(t + '/index.html')) t += '/index.html';
  else if (!fileSet.has(t) && fileSet.has(t + '.html')) t += '.html';
  return { t, hash };
}

function rel(fromFile, url) {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  const { t, hash } = target(url);
  let r = posix.relative(posix.dirname(fromFile), t) || posix.basename(t);
  return r + (hash ? '#' + hash : '');
}

for (const f of all) {
  const abs = join(OUT, f);
  if (f.endsWith('.html')) {
    let html = await readFile(abs, 'utf8');
    html = html.replace(/<source[^>]*type="image\/avif"[^>]*>/g, '');
    if (f === 'index.html') html = html.replace('</title>', '</title><meta name="claude:search" content="A personal portfolio website for a cybersecurity analyst and software developer in Kenya. Visitors browse case studies, a resume, expertise and contact details. Editorial Swiss-style layout in light grey, near-black and oxblood.">');
    html = html.replace(/<a[^>]*href="\/cv\/[^"]*"[^>]*>[\s\S]*?<\/a>/g, '');
    html = html.replace(/(\s(?:href|src|action|content)=")(\/[^"]*)"/g, (m, a, u) => {
      if (a.includes('content') && !u.startsWith('/_astro') && !u.startsWith('/og')) return m;
      return `${a}${rel(f, u)}"`;
    });
    html = html.replace(/(\ssrcset=")([^"]+)"/g, (_, a, list) =>
      `${a}${list.split(',').map((s) => { const [u, d] = s.trim().split(/\s+/); return [rel(f, u), d].filter(Boolean).join(' '); }).join(', ')}"`);
    html = html.replace(/url\((['"]?)(\/[^)'"]+)\1\)/g, (_, q, u) => `url(${q}${rel(f, u)}${q})`);
    html = html.replace(/<form class="form"[\s\S]*?<\/form>/,
      '<div class="form"><p class="lede">The contact form is active on the live website.</p><p class="small muted">This is a preview copy, so messages can\'t be sent from here. Use the GitHub link, or the email address once it is published.</p></div>');
    await writeFile(abs, html);
  } else if (f.endsWith('.css')) {
    let css = await readFile(abs, 'utf8');
    css = css.replace(/url\((['"]?)(\/[^)'"]+)\1\)/g, (_, q, u) => `url(${q}${rel(f, u)}${q})`);
    await writeFile(abs, css);
  } else if (f.endsWith('.js')) {
    // Module imports between bundled chunks are already relative. Nothing to do.
  }
}
console.log(`dist-preview/ ready: ${all.length} files`);
