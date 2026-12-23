import { SITE, LINKS, COURSES, CATEGORIES } from './site.mjs';
import { escapeHtml as e } from './markdown.mjs';

const ICONS = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true"><symbol id="i-graduation-cap" viewBox="0 0 24 24"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></symbol><symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></symbol><symbol id="i-lightbulb" viewBox="0 0 24 24"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></symbol><symbol id="i-alert" viewBox="0 0 24 24"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></symbol><symbol id="i-octagon" viewBox="0 0 24 24"><path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"/><path d="M12 8v4"/><path d="M12 16h.01"/></symbol><symbol id="i-circle-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/></symbol><symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></symbol><symbol id="i-list" viewBox="0 0 24 24"><path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/></symbol><symbol id="i-calendar" viewBox="0 0 24 24"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></symbol><symbol id="i-refresh" viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></symbol><symbol id="i-book-open" viewBox="0 0 24 24"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></symbol><symbol id="i-play" viewBox="0 0 24 24"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></symbol></svg>`;

function tracking() {
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}"></script>
<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag("js",new Date());gtag("config","${SITE.gaId}");gtag("config","${SITE.adsId}");
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments);};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${SITE.clarityId}");
</script>`;
}

function jsonLd(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

export function layout({ title, description, canonical, ogType = 'website', ogImage = SITE.ogImage, schema = [], body, noindex = false, extraHead = '' }) {
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
${tracking()}
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(description)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">'}
<link rel="canonical" href="${e(canonical)}">
<link rel="alternate" type="application/atom+xml" title="${e(SITE.blogName)}" href="${SITE.url}/blog/feed.xml">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${e(SITE.name)}">
<meta property="og:locale" content="${SITE.locale}">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(description)}">
<meta property="og:url" content="${e(canonical)}">
<meta property="og:image" content="${e(ogImage)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${e(title)}">
<meta name="twitter:description" content="${e(description)}">
<meta name="twitter:image" content="${e(ogImage)}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Noto+Sans+JP:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/blog/assets/blog.css">
${extraHead}
${schema.map(jsonLd).join('\n')}
</head>
<body>
${ICONS}
<a class="skip" href="#main">本文へ移動</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="${LINKS.landing}"><svg class="lg" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1A2659"/><path d="M16.5 49V15.5M16.5 30.5a15.5 15.5 0 0 1 31 0V49" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M27.2 32.1v13.8a1.6 1.6 0 0 0 2.4 1.4l10.9-6.9a1.6 1.6 0 0 0 0-2.8l-10.9-6.9a1.6 1.6 0 0 0-2.4 1.4z" fill="#FFD43B"/></svg><span>Nipporia<span class="sub"> AI Academy</span></span></a>
    <nav class="gnav" aria-label="サイト">
      <a href="${LINKS.landing}">講座</a><a href="/blog/">ブログ</a><a href="${LINKS.landing}#contact">お問い合わせ</a>
    </nav>
    <div class="top-actions">
      <a class="login" href="${LINKS.login}">ログイン</a>
      <a class="btn sm" href="${LINKS.register}" data-cta="blog_header_register">無料で登録</a>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="wrap">
    <nav aria-label="フッター">
      <a href="${LINKS.landing}">講座の案内</a>
      <a href="/blog/">ブログ</a>
      <a href="${LINKS.tokushoho}">特定商取引法に基づく表記</a>
      <a href="${LINKS.terms}">利用規約</a>
      <a href="${LINKS.privacy}">プライバシーポリシー</a>
      <a href="${LINKS.landing}#contact">お問い合わせ</a>
    </nav>
    <p>運営：Nipporia（ニッポリア）</p>
    <p>Claude および Claude Code は Anthropic の商標です。本サイトは Anthropic が提供・承認するものではありません。</p>
  </div>
</footer>
<script src="/blog/assets/blog.js" defer></script>
</body>
</html>
`;
}

export function formatDate(d) {
  const [y, m, day] = d.split('-').map(Number);
  return `${y}年${m}月${day}日`;
}

function breadcrumbs(items) {
  const html = `<nav class="crumbs" aria-label="パンくずリスト"><ol>${items
    .map((it, i) => (i < items.length - 1 ? `<li><a href="${it.path}">${e(it.name)}</a></li>` : `<li aria-current="page">${e(it.name)}</li>`))
    .join('')}</ol></nav>`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.path })),
  };
  return { html, schema };
}

function ctaBox(slug, position) {
  const free = COURSES.map((c) => `<li><a href="${c.url}" data-cta="blog_${slug}_${position}_course">${e(c.name)}</a><span>全${c.lessons}回</span></li>`).join('');
  return `<section class="cta-box" aria-labelledby="cta-${position}">
  <p class="cta-eyebrow">Nipporia AI Academy</p>
  <h2 id="cta-${position}" class="cta-title">Claude Code を、動画で見ながら覚える</h2>
  <p>1本1〜2分ほどの短い動画で、画面を見ながら同じ操作をたどれます。いまは5講座・全74回。どの講座も約3割の回は、登録しなくても無料で見られます。</p>
  <ul class="cta-courses">${free}</ul>
  <p class="cta-actions"><a class="btn" href="${LINKS.freeLessons}" data-cta="blog_${slug}_${position}_free">無料の動画を見る<span class="go"><svg class="i" aria-hidden="true"><use href="#i-arrow-right"/></svg></span></a><a class="btn line" href="${LINKS.register}" data-cta="blog_${slug}_${position}_register">無料で登録</a></p>
</section>`;
}

function tocHtml(toc) {
  if (toc.length < 2) return '';
  const items = toc
    .map((h) => `<li><a href="#${h.id}">${e(h.text)}</a>${h.children.length ? `<ol>${h.children.map((c) => `<li><a href="#${c.id}">${e(c.text)}</a></li>`).join('')}</ol>` : ''}</li>`)
    .join('');
  return `<details class="toc" open><summary><svg class="i" aria-hidden="true"><use href="#i-list"/></svg>この記事の目次</summary><nav aria-label="目次"><ol>${items}</ol></nav></details>`;
}

export function postPage(post, { related, author }) {
  const url = `${SITE.url}/blog/${post.slug}/`;
  const category = CATEGORIES[post.category];
  const crumbs = breadcrumbs([
    { name: 'ホーム', path: LINKS.landing },
    { name: 'ブログ', path: '/blog/' },
    { name: category.name, path: `/blog/category/${post.category}/` },
    { name: post.title, path: `/blog/${post.slug}/` },
  ]);
  const image = post.image ? `${SITE.url}/blog/${post.slug}/${post.image}` : SITE.ogImage;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: [image],
    datePublished: `${post.published}T09:00:00+09:00`,
    dateModified: `${post.updated}T09:00:00+09:00`,
    inLanguage: 'ja',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    keywords: post.tags.join(', '),
    articleSection: category.name,
    author: { '@type': 'Organization', name: author.name, url: SITE.url + author.url },
    publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url + LINKS.landing, logo: { '@type': 'ImageObject', url: SITE.logo } },
    citation: post.sources.map((s) => s.url),
  };
  const schema = [article, crumbs.schema];
  if (post.faq.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.aText } })),
    });
  }

  const summary = post.summary.length
    ? `<section class="summary" aria-labelledby="summary-title"><h2 id="summary-title" class="summary-title">この記事の要点</h2><ul>${post.summaryHtml.map((s) => `<li>${s}</li>`).join('')}</ul></section>`
    : '';

  const faq = post.faq.length
    ? `<section class="faq" aria-labelledby="faq"><h2 id="faq"><a class="anchor" href="#faq" aria-hidden="true" tabindex="-1">#</a>よくある質問</h2>${post.faq
        .map((f) => `<details><summary>${e(f.q)}</summary><div class="faq-a">${f.aHtml}</div></details>`)
        .join('')}</section>`
    : '';

  const sources = `<section class="sources" aria-labelledby="sources"><h2 id="sources"><a class="anchor" href="#sources" aria-hidden="true" tabindex="-1">#</a>参考にした資料</h2><p class="sources-note">記事の内容は、次の資料と照らし合わせて確かめています（確認日：${formatDate(post.factChecked)}）。ツールの画面や料金は変わることがあるので、最新の情報は公式のページで確かめてください。</p><ol>${post.sources
    .map((s) => `<li><a href="${e(s.url)}" target="_blank" rel="noopener">${e(s.title)}</a>${s.publisher ? `<span class="src-pub">（${e(s.publisher)}）</span>` : ''}</li>`)
    .join('')}</ol></section>`;

  const relatedHtml = related.length
    ? `<section class="related" aria-labelledby="related"><h2 id="related">あわせて読みたい</h2><ul class="cards">${related.map(card).join('')}</ul></section>`
    : '';

  const authorBox = `<section class="author" aria-label="この記事を書いた人"><p class="author-name">${e(author.name)}</p><p class="author-role">${e(author.role)}</p><p>${e(author.bio)}</p></section>`;

  const hero = post.image
    ? `<figure class="hero-img"><img src="/blog/${post.slug}/${e(post.image)}" alt="${e(post.imageAlt)}"${post.imageSize ? ` width="${post.imageSize.width}" height="${post.imageSize.height}"` : ''} fetchpriority="high" decoding="async"></figure>`
    : '';

  const body = `<div class="wrap article-wrap">
${crumbs.html}
<article class="post">
  <header class="post-head">
    <p class="post-cat"><a href="/blog/category/${post.category}/">${e(category.name)}</a></p>
    <h1>${e(post.title)}</h1>
    <p class="post-lead">${e(post.description)}</p>
    <p class="post-meta"><span><svg class="i" aria-hidden="true"><use href="#i-calendar"/></svg>公開 <time datetime="${post.published}">${formatDate(post.published)}</time></span>${post.updated !== post.published ? `<span><svg class="i" aria-hidden="true"><use href="#i-refresh"/></svg>更新 <time datetime="${post.updated}">${formatDate(post.updated)}</time></span>` : ''}<span><svg class="i" aria-hidden="true"><use href="#i-book-open"/></svg>約${post.readingMinutes}分で読めます</span></p>
  </header>
  ${hero}
  ${summary}
  ${tocHtml(post.toc)}
  <div class="prose">
${post.html}
  </div>
  ${faq}
  ${ctaBox(post.slug, 'end')}
  ${sources}
  ${authorBox}
</article>
${relatedHtml}
</div>`;

  return layout({
    title: `${post.title}｜${SITE.name}`,
    description: post.description,
    canonical: url,
    ogType: 'article',
    ogImage: image,
    schema,
    body,
    extraHead: `<meta property="article:published_time" content="${post.published}T09:00:00+09:00">\n<meta property="article:modified_time" content="${post.updated}T09:00:00+09:00">`,
  });
}

export function card(post) {
  const cat = CATEGORIES[post.category];
  const img = post.image
    ? `<img src="/blog/${post.slug}/${e(post.image)}" alt=""${post.imageSize ? ` width="${post.imageSize.width}" height="${post.imageSize.height}"` : ''} loading="lazy" decoding="async">`
    : `<span class="card-ph" aria-hidden="true"><svg class="i"><use href="#i-book-open"/></svg></span>`;
  return `<li class="card"><a href="/blog/${post.slug}/"><span class="card-img">${img}</span><span class="card-body"><span class="card-cat">${e(cat.name)}</span><span class="card-title">${e(post.title)}</span><span class="card-desc">${e(post.description)}</span><span class="card-date"><time datetime="${post.updated}">${formatDate(post.updated)}</time></span></span></a></li>`;
}

export function lpCard(post) {
  const cat = CATEGORIES[post.category];
  const img = post.image
    ? `<span class="bl-img"><img src="/blog/${post.slug}/${e(post.image)}" alt=""${post.imageSize ? ` width="${post.imageSize.width}" height="${post.imageSize.height}"` : ''} loading="lazy" decoding="async"></span>`
    : '';
  return `<li class="bl-card"><a href="/blog/${post.slug}/" data-cta="lp_blog_post">${img}<span class="bl-bd"><span class="bl-cat">${e(cat.name)}</span><b>${e(post.title)}</b><span class="bl-desc">${e(post.description)}</span></span></a></li>`;
}

export function indexPage(posts, { categorySlug } = {}) {
  const cat = categorySlug ? CATEGORIES[categorySlug] : null;
  const pathName = cat ? `/blog/category/${categorySlug}/` : '/blog/';
  const title = cat ? `${cat.name}の記事一覧｜${SITE.name}` : `${SITE.blogName}｜Claude Code と AI エージェントの使い方`;
  const description = cat ? cat.description : SITE.blogDescription;
  const crumbItems = [{ name: 'ホーム', path: LINKS.landing }, { name: 'ブログ', path: '/blog/' }];
  if (cat) crumbItems.push({ name: cat.name, path: pathName });
  const crumbs = breadcrumbs(crumbItems);
  const usedCats = Object.entries(CATEGORIES).filter(([slug]) => posts.some((p) => p.category === slug) || slug === categorySlug);
  const nav = `<nav class="cat-nav" aria-label="カテゴリー"><a href="/blog/"${!cat ? ' aria-current="page"' : ''}>すべて</a>${usedCats
    .map(([slug, c]) => `<a href="/blog/category/${slug}/"${slug === categorySlug ? ' aria-current="page"' : ''}>${e(c.name)}</a>`)
    .join('')}</nav>`;
  const list = posts.length ? `<ul class="cards">${posts.map(card).join('')}</ul>` : '<p class="empty">まだ記事がありません。</p>';
  const schema = [
    crumbs.schema,
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: SITE.blogName,
      url: SITE.url + pathName,
      inLanguage: 'ja',
      description,
      publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url + LINKS.landing },
      blogPost: posts.slice(0, 20).map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blog/${p.slug}/`, datePublished: p.published, dateModified: p.updated })),
    },
  ];
  const body = `<div class="wrap">
${crumbs.html}
<header class="list-head">
  <h1>${cat ? e(cat.name) : 'ブログ'}</h1>
  <p>${e(description)}</p>
</header>
${nav}
${list}
${ctaBox('index', cat ? categorySlug : 'list')}
</div>`;
  return layout({ title, description, canonical: SITE.url + pathName, schema, body });
}

export function notFoundPage() {
  const body = `<div class="wrap list-head"><h1>ページが見つかりません</h1><p>記事の場所が変わったか、削除された可能性があります。</p><p><a class="text-link" href="/blog/">ブログの記事一覧へ</a></p></div>`;
  return layout({ title: `ページが見つかりません｜${SITE.name}`, description: 'お探しのページは見つかりませんでした。', canonical: `${SITE.url}/blog/`, body, noindex: true });
}
