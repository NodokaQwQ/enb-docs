import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { parseHTML } from 'linkedom';

const origin = 'https://enb.oproxy.world';
const pages = new Map();
for (const path of await readdir('dist', { recursive: true })) {
  if (path.endsWith('.html')) {
    const route = '/' + path.replace(/index\.html$/, '');
    pages.set(route, parseHTML(await readFile(join('dist', path), 'utf8')).document);
  }
}

const errors = [];
for (const [route, page] of pages) {
  assert.equal(page.querySelectorAll('h1').length, 1, `${route} requires one page heading`);
  for (const element of page.querySelectorAll('a[href], img[src]')) {
    const url = new URL(element.getAttribute(element.localName === 'img' ? 'src' : 'href'), origin + route);
    if (url.origin !== origin) continue;
    const target = decodeURIComponent(url.pathname);
    const targetPage = pages.get(target.endsWith('/') ? target : target + '/') ?? pages.get(target);
    if (targetPage) {
      if (url.hash && !targetPage.getElementById(decodeURIComponent(url.hash.slice(1)))) {
        errors.push(`${route} → ${target}${url.hash} has no matching anchor`);
      }
    } else {
      const file = await stat(join('dist', target)).catch(() => null);
      if (!file?.isFile()) errors.push(`${route} → ${target} is missing`);
    }
  }
}
assert.equal(errors.length, 0, errors.join('\n'));
assert.deepEqual(await readFile('dist/install.sh'), await readFile('public/install.sh'));
assert.ok((await stat('dist/pagefind/pagefind.js')).isFile());
assert.ok(pages.has('/404.html'));
console.log(`Verified ${pages.size} pages, internal links, anchors, search and /install.sh.`);
