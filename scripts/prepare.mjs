import { execFileSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, posix, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkStringify from 'remark-stringify';
import { visit } from 'unist-util-visit';
import { documents, repository } from './documents.mjs';

const checkout = process.env.ENB_SOURCE ? undefined : await mkdtemp(join(tmpdir(), 'enb-docs-'));
const root = checkout ?? resolve(process.env.ENB_SOURCE);
const generated = '.generated/docs';

function rewriteURL(url, source, routes) {
  if (!url || /^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(url)) return url;
  const [, pathname, suffix] = url.match(/^([^?#]*)(.*)$/);
  const target = posix.normalize(posix.join(posix.dirname(source), decodeURI(pathname)));
  if (routes.has(target)) return routes.get(target) + suffix;
  if (/^docs\/(images|brand)\/.*\.(png|jpe?g|svg|webp)$/i.test(target)) return '/' + target.slice(5) + suffix;
  if (/^releases\/(head|node)-stable\.json$/.test(target)) return '/' + target + suffix;
  return `${repository}/blob/master/${target}${suffix}`;
}

try {
  if (checkout) execFileSync('git', ['clone', '--depth', '1', '--branch', 'master', repository, checkout], { stdio: 'inherit' });
  const revision = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD'], { encoding: 'utf8' });
  const releasePages = (await readdir(join(root, 'releases')))
    .filter((name) => /^\d+\.\d+\.\d+\.md$/.test(name))
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
    .map((name) => ({ source: `releases/${name}`, slug: `releases/${name.slice(0, -3)}`, title: `版本 ${name.slice(0, -3)}`, section: '版本说明' }));
  const entries = [...documents, ...releasePages];
  const routes = new Map(entries.map(({ source, slug }) => [source, `/${slug}/`]));
  await rm(generated, { recursive: true, force: true });
  for (const entry of entries) {
    let body = (await readFile(join(root, entry.source), 'utf8')).replace(/^# .+\r?\n/, '');
    if (entry.source === 'README.md') body = body.replace(/^<p align="center">[\s\S]*?<\/h1>\s*/, '');
    const markdown = await unified().use(remarkParse).use(() => (tree) => {
      visit(tree, (node) => {
        if (node.type === 'link' || node.type === 'image' || node.type === 'definition') {
          node.url = rewriteURL(node.url, entry.source, routes);
        }
        if (node.type === 'html') {
          node.value = node.value.replace(/(src|href)="([^"]+)"/g, (_, attr, url) => `${attr}="${rewriteURL(url, entry.source, routes)}"`);
        }
      });
    }).use(remarkStringify, { bullet: '-', fences: true }).process(body);
    const destination = join(generated, `${entry.slug}.md`);
    await mkdir(dirname(destination), { recursive: true });
    const frontmatter = Object.entries(entry).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join('\n');
    await writeFile(destination, `---\n${frontmatter}\n---\n\n${markdown}`);
  }

  for (const folder of ['images', 'brand']) {
    await rm(`public/${folder}`, { recursive: true, force: true });
    await cp(join(root, 'docs', folder), `public/${folder}`, { recursive: true, filter: (path) => !path.endsWith('.md') });
  }
  await mkdir('public/releases', { recursive: true });
  for (const component of ['head', 'node']) {
    const path = `releases/${component}-stable.json`;
    await cp(join(root, path), `public/${path}`);
  }
  await cp(join(root, 'deploy/native/install-head.sh'), 'public/install.sh');
  await writeFile('public/source-revision.txt', revision);
  console.log(`Prepared ${entries.length} ENB documents from ${revision.trim()}.`);
} finally {
  if (checkout) await rm(checkout, { recursive: true, force: true });
}
