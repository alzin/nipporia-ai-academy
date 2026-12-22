import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { imageSize } from 'image-size';
import { SITE, LINKS, COURSES, AUTHORS, CATEGORIES } from './site.mjs';
import { createRenderer, getHighlighter, renderInline } from './markdown.mjs';
import { postPage, indexPage, notFoundPage, lpCard } from './templates.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS = path.join(ROOT, 'posts');
const ASSETS = path.join(ROOT, 'assets');
const OUT = path.join(ROOT, 'dist');
const LANDING = path.join(ROOT, '..', 'landing', 'claude-code', 'index.html');
const LP_SLOT = '<ul class="bl-grid" id="blog-latest"></ul>';
const args = new Set(process.argv.slice(2));
const CHECK_ONLY = args.has('--check');
const WITH_DRAFTS = args.has('--drafts');
const TODAY = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);

const errors = [];
const warnings = [];

function toDate(v) {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  return null;
}

function stripMd(s) {
  return String(s || '').replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
}

function readingMinutes(md) {
  const text = md.replace(/```[\s\S]*?```/g, '').replace(/[#>*`|\-\[\]()!]/g, '');
  return Math.max(1, Math.round(text.length / 500));
}

function loadPost(dirName, highlighter) {
  const dir = path.join(POSTS, dirName);
  const file = path.join(dir, 'index.md');
  if (!fs.existsSync(file)) {
    errors.push(`${dirName}: missing index.md`);
    return null;
  }
  const { data: fm, content } = matter(fs.readFileSync(file, 'utf8'));
  const slug = dirName;
  const where = `${slug}`;
  const need = (key) => {
    if (fm[key] === undefined || fm[key] === null || fm[key] === '') errors.push(`${where}: front matter "${key}" is required`);
  };
  ['title', 'description', 'published', 'category', 'keyword', 'sources', 'factChecked'].forEach(need);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) errors.push(`${where}: folder name must be lowercase-with-dashes`);
  if (fm.slug && fm.slug !== slug) errors.push(`${where}: slug "${fm.slug}" does not match folder name`);
  if (fm.category && !CATEGORIES[fm.category]) errors.push(`${where}: unknown category "${fm.category}" (use one of ${Object.keys(CATEGORIES).join(', ')})`);
  const author = AUTHORS[fm.author || 'editorial'];
  if (!author) errors.push(`${where}: unknown author "${fm.author}"`);

  const published = toDate(fm.published);
  const updated = toDate(fm.updated || fm.published);
  const factChecked = toDate(fm.factChecked);
  if (fm.published && !published) errors.push(`${where}: published must be YYYY-MM-DD`);
  if (fm.factChecked && !factChecked) errors.push(`${where}: factChecked must be YYYY-MM-DD`);
  if (published && updated && updated < published) errors.push(`${where}: updated is before published`);

  const title = String(fm.title || '');
  const description = String(fm.description || '');
  if (title.length > 48) warnings.push(`${where}: title is ${title.length} characters; Google usually shows about 30-40 Japanese characters`);
  if (description.length < 60 || description.length > 140) warnings.push(`${where}: description is ${description.length} characters; aim for 80-120`);
  if (fm.keyword && !title.toLowerCase().replace(/\s/g, '').includes(String(fm.keyword).toLowerCase().split(/\s+/)[0].replace(/\s/g, ''))) {
    warnings.push(`${where}: the title does not contain the main keyword "${fm.keyword}"`);
  }

  const sources = Array.isArray(fm.sources) ? fm.sources : [];
  if (sources.length < 2) errors.push(`${where}: list at least 2 sources that back the facts in the article`);
  sources.forEach((s, i) => {
    if (!s || !s.title || !s.url || !/^https:\/\//.test(s.url)) errors.push(`${where}: source ${i + 1} needs a title and an https url`);
  });

  const summary = Array.isArray(fm.summary) ? fm.summary.map(String) : [];
  if (summary.length < 3) warnings.push(`${where}: add 3-5 summary points (they answer the question first, for readers and AI answers)`);
  const faq = (Array.isArray(fm.faq) ? fm.faq : []).map((f, i) => {
    if (!f || !f.q || !f.a) errors.push(`${where}: faq ${i + 1} needs q and a`);
    return { q: String(f?.q || ''), aHtml: renderInline(String(f?.a || '')), aText: stripMd(f?.a) };
  });

  let imageSizeInfo = null;
  if (fm.image) {
    const img = path.join(dir, fm.image);
    if (!fs.existsSync(img)) errors.push(`${where}: cover image not found: ${fm.image}`);
    else {
      try {
        const d = imageSize(fs.readFileSync(img));
        imageSizeInfo = { width: d.width, height: d.height };
        if (d.width < 1200) warnings.push(`${where}: cover image is ${d.width}px wide; use at least 1200px for Google Discover`);
      } catch {
        errors.push(`${where}: cannot read cover image`);
      }
    }
    if (!fm.imageAlt) errors.push(`${where}: imageAlt is required when image is set`);
  }

  const renderer = createRenderer({ postDir: dir, slug, highlighter, errors });
  const { html, toc, links, images } = renderer.render(content);
  if (toc.length < 3) warnings.push(`${where}: only ${toc.length} h2 sections`);
  if (!/\]\(\/claude-code\/|\]\(\/blog\/|:::cta/.test(content)) warnings.push(`${where}: no internal link to the course page or another article`);

  return {
    slug,
    dir,
    title,
    description,
    published,
    updated,
    factChecked,
    category: fm.category,
    tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
    keyword: String(fm.keyword || ''),
    image: fm.image || null,
    imageAlt: fm.imageAlt || '',
    imageSize: imageSizeInfo,
    summary,
    summaryHtml: summary.map((s) => renderInline(s)),
    faq,
    sources,
    author: fm.author || 'editorial',
    draft: fm.draft === true,
    html,
    toc,
    links,
    images,
    readingMinutes: readingMinutes(content),
  };
}

function relatedFor(post, all) {
  return all
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: (p.category === post.category ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || (a.p.updated < b.p.updated ? 1 : -1))
    .slice(0, 3)
    .map((x) => x.p);
}

function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function copyDir(from, to, filter = () => true) {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const name of fs.readdirSync(from)) {
    const src = path.join(from, name);
    const dst = path.join(to, name);
    if (fs.statSync(src).isDirectory()) copyDir(src, dst, filter);
    else if (filter(name)) fs.copyFileSync(src, dst);
  }
}

function xml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function sitemap(posts) {
  const latest = posts.reduce((m, p) => (p.updated > m ? p.updated : m), '2026-12-20');
  const urls = [
    { loc: `${SITE.url}${LINKS.landing}`, lastmod: null },
    { loc: `${SITE.url}/blog/`, lastmod: latest },
    ...Object.keys(CATEGORIES)
      .filter((c) => posts.some((p) => p.category === c))
      .map((c) => ({ loc: `${SITE.url}/blog/category/${c}/`, lastmod: posts.filter((p) => p.category === c).reduce((m, p) => (p.updated > m ? p.updated : m), '') })),
    ...posts.map((p) => ({ loc: `${SITE.url}/blog/${p.slug}/`, lastmod: p.updated, image: p.image ? `${SITE.url}/blog/${p.slug}/${p.image}` : null })),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map((u) => `  <url><loc>${xml(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${u.image ? `<image:image><image:loc>${xml(u.image)}</image:loc></image:image>` : ''}</url>`)
  .join('\n')}
</urlset>
`;
}

function feed(posts) {
  const items = posts.slice(0, 30);
  const updated = items.length ? `${items[0].updated}T09:00:00+09:00` : `${TODAY}T09:00:00+09:00`;
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="ja">
  <title>${xml(SITE.blogName)}</title>
  <subtitle>${xml(SITE.blogDescription)}</subtitle>
  <link href="${SITE.url}/blog/feed.xml" rel="self"/>
  <link href="${SITE.url}/blog/"/>
  <id>${SITE.url}/blog/</id>
  <updated>${updated}</updated>
${items
  .map(
    (p) => `  <entry>
    <title>${xml(p.title)}</title>
    <link href="${SITE.url}/blog/${p.slug}/"/>
    <id>${SITE.url}/blog/${p.slug}/</id>
    <published>${p.published}T09:00:00+09:00</published>
    <updated>${p.updated}T09:00:00+09:00</updated>
    <author><name>${xml(AUTHORS[p.author].name)}</name></author>
    <summary>${xml(p.description)}</summary>
  </entry>`,
  )
  .join('\n')}
</feed>
`;
}

function llmsTxt(posts) {
  const lines = [
    `# ${SITE.name}`,
    '',
    '> 日本語で学べる Claude Code の動画講座です。1本1〜2分ほどの短い動画で、Claude Code の使い方、頼み方、結果の確かめ方、権限とデータの守り方を学べます。いまは5講座・全74回。どの講座も約3割の回は登録しなくても無料で見られます。運営は Nipporia（ニッポリア）です。',
    '',
    '## 講座',
    '',
    `- [講座の案内](${SITE.url}${LINKS.landing}): 講座の内容、無料で見られる回、料金、よくある質問`,
    ...COURSES.map((c) => `- [${c.name}](${SITE.url}${c.url}): 全${c.lessons}回。${c.description}`),
    '',
    '## ブログ',
    '',
    ...posts.map((p) => `- [${p.title}](${SITE.url}/blog/${p.slug}/): ${p.description}`),
    '',
  ];
  return lines.join('\n');
}

function landingWithPosts(posts) {
  if (!fs.existsSync(LANDING)) {
    warnings.push(`landing page not found at ${LANDING}: the course page will not list articles`);
    return null;
  }
  const html = fs.readFileSync(LANDING, 'utf8');
  if (!html.includes(LP_SLOT)) {
    errors.push(`landing page has no ${LP_SLOT} slot for the latest articles`);
    return null;
  }
  return html.replace(LP_SLOT, `<ul class="bl-grid" id="blog-latest">${posts.slice(0, 3).map(lpCard).join('')}</ul>`);
}

async function main() {
  const highlighter = await getHighlighter();
  const dirs = fs.existsSync(POSTS) ? fs.readdirSync(POSTS).filter((d) => fs.statSync(path.join(POSTS, d)).isDirectory() && !d.startsWith('_')) : [];
  const loaded = dirs.map((d) => loadPost(d, highlighter)).filter(Boolean);
  const live = loaded.filter((p) => (WITH_DRAFTS || !p.draft) && (WITH_DRAFTS || !p.published || p.published <= TODAY));
  const known = new Set(live.map((p) => p.slug));
  const allSlugs = new Set(loaded.map((p) => p.slug));
  for (const p of loaded) {
    for (const href of p.links) {
      const m = href.match(/^\/blog\/([a-z0-9-]+)\/?(?:#.*)?$/);
      if (m && m[1] !== 'category' && !allSlugs.has(m[1])) errors.push(`${p.slug}: link to missing article ${href}`);
      if (m && !known.has(m[1]) && allSlugs.has(m[1]) && !p.draft) warnings.push(`${p.slug}: links to ${href}, which is not published yet`);
    }
  }
  const posts = live.sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : a.slug.localeCompare(b.slug)));

  const landing = landingWithPosts(posts);

  warnings.forEach((w) => console.warn(`warning  ${w}`));
  if (errors.length) {
    errors.forEach((er) => console.error(`error    ${er}`));
    console.error(`\n${errors.length} error(s). Nothing was built.`);
    process.exit(1);
  }
  if (CHECK_ONLY) {
    console.log(`OK: ${loaded.length} article(s) checked, ${posts.length} would be published, ${warnings.length} warning(s).`);
    return;
  }

  fs.rmSync(OUT, { recursive: true, force: true });
  copyDir(ASSETS, path.join(OUT, 'blog', 'assets'));
  for (const post of posts) {
    write(`blog/${post.slug}/index.html`, postPage(post, { related: relatedFor(post, posts), author: AUTHORS[post.author] }));
    copyDir(post.dir, path.join(OUT, 'blog', post.slug), (name) => /\.(webp|png|jpe?g|gif|svg|avif)$/i.test(name));
  }
  write('blog/index.html', indexPage(posts));
  for (const c of Object.keys(CATEGORIES)) {
    const inCat = posts.filter((p) => p.category === c);
    if (inCat.length) write(`blog/category/${c}/index.html`, indexPage(inCat, { categorySlug: c }));
  }
  write('blog/404.html', notFoundPage());
  write('blog/feed.xml', feed(posts));
  write('sitemap.xml', sitemap(posts));
  write('llms.txt', llmsTxt(posts));
  if (landing) write('claude-code/index.html', landing);
  console.log(`Built ${posts.length} article(s) into ${path.relative(process.cwd(), OUT) || OUT}. ${warnings.length} warning(s).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
