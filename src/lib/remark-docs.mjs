// Remark plugin for the docs/ collection.
//
// 1. Lifts the first `# Heading` out of the body into frontmatter `title`, so the
//    page layout renders it once (the docs keep their H1 for GitHub readers).
// 2. Rewrites relative links between docs (`../governance/code-of-conduct.md#x`)
//    to site URLs (`/docs/governance/code-of-conduct/#x`), trailing slash per the
//    house link convention.
import path from 'node:path';

const DOCS_DIR = path.resolve('docs');

function textOf(node) {
  if (node.type === 'text' || node.type === 'inlineCode') return node.value;
  return (node.children ?? []).map(textOf).join('');
}

function rewrite(url, filePath) {
  if (!url || /^[a-z]+:/i.test(url) || url.startsWith('#') || url.startsWith('/')) return url;
  const [target, hash] = url.split('#');
  if (!target.endsWith('.md')) return url;
  const abs = path.resolve(path.dirname(filePath), target);
  const rel = path.relative(DOCS_DIR, abs);
  if (rel.startsWith('..')) return url; // points outside docs/ (e.g. the README): leave it
  const slug = rel.replace(/\.md$/, '').split(path.sep).join('/').toLowerCase();
  return `/docs/${slug}/${hash ? `#${hash}` : ''}`;
}

function visit(node, fn) {
  fn(node);
  for (const child of node.children ?? []) visit(child, fn);
}

export default function remarkDocs() {
  return (tree, file) => {
    const filePath = file.path ?? file.history?.[0];
    if (!filePath || !path.resolve(filePath).startsWith(DOCS_DIR)) return;

    const idx = tree.children.findIndex((n) => n.type === 'heading' && n.depth === 1);
    if (idx !== -1) {
      const title = textOf(tree.children[idx]).trim();
      tree.children.splice(idx, 1);
      file.data.astro ??= {};
      file.data.astro.frontmatter ??= {};
      file.data.astro.frontmatter.title ??= title;
    }

    visit(tree, (node) => {
      if (node.type === 'link' || node.type === 'definition') node.url = rewrite(node.url, filePath);
    });
  };
}
