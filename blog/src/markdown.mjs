import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';
import { createHighlighter } from 'shiki';
import { imageSize } from 'image-size';

const LANGS = ['bash', 'bat', 'shellscript', 'powershell', 'json', 'jsonc', 'yaml', 'toml', 'markdown', 'javascript', 'typescript', 'jsx', 'tsx', 'html', 'css', 'python', 'dart', 'diff', 'sql', 'dockerfile', 'ini', 'xml', 'go', 'rust', 'java', 'kotlin', 'swift', 'php', 'ruby'];
const LANG_ALIASES = { sh: 'bash', shell: 'bash', zsh: 'bash', console: 'bash', terminal: 'bash', ps: 'powershell', ps1: 'powershell', cmd: 'bat', batch: 'bat', js: 'javascript', ts: 'typescript', md: 'markdown', yml: 'yaml', py: 'python', docker: 'dockerfile', text: 'text', txt: 'text', plaintext: 'text' };
const LANG_LABELS = { bash: 'ターミナル', powershell: 'PowerShell', bat: 'コマンドプロンプト', json: 'JSON', jsonc: 'JSON', yaml: 'YAML', toml: 'TOML', markdown: 'Markdown', javascript: 'JavaScript', typescript: 'TypeScript', jsx: 'JSX', tsx: 'TSX', html: 'HTML', css: 'CSS', python: 'Python', dart: 'Dart', diff: '差分', sql: 'SQL', dockerfile: 'Dockerfile', text: 'テキスト' };
const CALLOUTS = {
  note: { label: 'メモ', icon: 'i-info' },
  tip: { label: 'ポイント', icon: 'i-lightbulb' },
  warning: { label: '注意', icon: 'i-alert' },
  danger: { label: '危険', icon: 'i-octagon' },
  check: { label: '確認', icon: 'i-circle-check' },
};

let highlighterPromise;
export function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({ themes: ['github-light'], langs: LANGS });
  }
  return highlighterPromise;
}

export function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseFenceInfo(info) {
  const raw = (info || '').trim();
  const lang = (raw.split(/\s+/)[0] || 'text').toLowerCase();
  const titleMatch = raw.match(/title=(?:"([^"]+)"|'([^']+)'|(\S+))/);
  const title = titleMatch ? (titleMatch[1] || titleMatch[2] || titleMatch[3]) : '';
  return { lang: LANG_ALIASES[lang] || lang, title };
}

function plainText(html) {
  return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim();
}

export function createRenderer({ postDir, slug, highlighter, errors }) {
  const toc = [];
  const links = [];
  const images = [];
  let h2 = 0;
  let h3 = 0;
  let codeCount = 0;

  const marked = new Marked({ gfm: true, breaks: false });

  marked.use({
    extensions: [
      {
        name: 'callout',
        level: 'block',
        start(src) {
          const i = src.match(/^:::/m);
          return i ? i.index : undefined;
        },
        tokenizer(src) {
          const m = /^:::(note|tip|warning|danger|check|cta)(?:[ \t]+([^\n]*))?\n([\s\S]*?)\n:::(?:\n|$)/.exec(src);
          if (!m) return undefined;
          return {
            type: 'callout',
            raw: m[0],
            kind: m[1],
            title: (m[2] || '').trim(),
            tokens: this.lexer.blockTokens(m[3].trim()),
          };
        },
        renderer(token) {
          const body = this.parser.parse(token.tokens);
          if (token.kind === 'cta') {
            return `<aside class="cta-inline"><p class="cta-inline-title">${escapeHtml(token.title || '動画で見ながら覚えたい人へ')}</p>${body}<p class="cta-inline-actions"><a class="btn sm" href="/register" data-cta="blog_${slug}_inline_register">無料で登録</a><a class="text-link" href="/claude-code/" data-cta="blog_${slug}_inline_lp">講座の中身を見る</a></p></aside>`;
          }
          const c = CALLOUTS[token.kind];
          const title = token.title || c.label;
          return `<aside class="callout callout-${token.kind}"><p class="callout-title"><svg class="i" aria-hidden="true"><use href="#${c.icon}"/></svg><span>${escapeHtml(title)}</span></p>${body}</aside>`;
        },
      },
    ],
    renderer: {
      heading({ tokens, depth }) {
        let inner = this.parser.parseInline(tokens);
        let id = '';
        const custom = inner.match(/\s*\{#([a-z0-9-]+)\}\s*$/);
        if (custom) {
          id = custom[1];
          inner = inner.slice(0, custom.index);
        }
        if (depth === 2) {
          h2 += 1;
          h3 = 0;
          id = id || `s${h2}`;
          toc.push({ id, text: plainText(inner), children: [] });
        } else if (depth === 3) {
          h3 += 1;
          id = id || `s${h2}-${h3}`;
          if (toc.length) toc[toc.length - 1].children.push({ id, text: plainText(inner) });
        } else if (depth === 1) {
          errors.push(`${slug}: use ## and ### inside the article; the page title is the only h1`);
        }
        const tag = `h${depth}`;
        return id
          ? `<${tag} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inner}</${tag}>\n`
          : `<${tag}>${inner}</${tag}>\n`;
      },
      code({ text, lang }) {
        codeCount += 1;
        const { lang: l, title } = parseFenceInfo(lang);
        const known = highlighter.getLoadedLanguages().includes(l);
        const html = known && l !== 'text'
          ? highlighter.codeToHtml(text, { lang: l, theme: 'github-light' })
          : `<pre class="shiki"><code>${escapeHtml(text)}</code></pre>`;
        const label = title || LANG_LABELS[l] || l.toUpperCase();
        const isTerm = l === 'bash' || l === 'powershell' || l === 'bat';
        return `<div class="code${isTerm ? ' code-term' : ''}${l === 'text' ? ' code-text' : ''}"><div class="code-head"><span class="code-title">${escapeHtml(label)}</span><button class="copy" type="button" data-copy>コピー</button></div>${html}</div>\n`;
      },
      paragraph({ tokens }) {
        const meaningful = tokens.filter((t) => !(t.type === 'text' && !t.text.trim()));
        if (meaningful.length === 1 && meaningful[0].type === 'image') {
          return this.parser.parseInline(meaningful);
        }
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },
      image({ href, title, text }) {
        if (!text) errors.push(`${slug}: image ${href} needs alt text`);
        let src = href;
        let size = '';
        if (!/^https?:\/\//.test(href) && !href.startsWith('/')) {
          const file = path.join(postDir, href);
          if (!fs.existsSync(file)) {
            errors.push(`${slug}: image not found: ${href}`);
          } else {
            images.push(href);
            try {
              const dim = imageSize(fs.readFileSync(file));
              if (dim.width && dim.height) size = ` width="${dim.width}" height="${dim.height}"`;
            } catch {
              errors.push(`${slug}: cannot read image size: ${href}`);
            }
          }
          src = `/blog/${slug}/${href}`;
        }
        const img = `<img src="${escapeHtml(src)}" alt="${escapeHtml(text)}"${size} loading="lazy" decoding="async">`;
        return title
          ? `<figure>${img}<figcaption>${escapeHtml(title)}</figcaption></figure>\n`
          : `<figure>${img}</figure>\n`;
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens);
        links.push(href);
        const t = title ? ` title="${escapeHtml(title)}"` : '';
        if (/^https?:\/\//.test(href) && !href.startsWith('https://academy.nipporia.com')) {
          return `<a href="${escapeHtml(href)}"${t} target="_blank" rel="noopener">${inner}</a>`;
        }
        return `<a href="${escapeHtml(href)}"${t}>${inner}</a>`;
      },
      table(token) {
        const head = token.header.map((c, i) => `<th${token.align[i] ? ` style="text-align:${token.align[i]}"` : ''}>${this.parser.parseInline(c.tokens)}</th>`).join('');
        const rows = token.rows
          .map((r) => `<tr>${r.map((c, i) => `<td${token.align[i] ? ` style="text-align:${token.align[i]}"` : ''}>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`)
          .join('\n');
        return `<div class="table-wrap" tabindex="0" role="region" aria-label="表"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
    },
  });

  return {
    render(md) {
      const html = marked.parse(md);
      return { html, toc, links, images, codeCount };
    },
  };
}

export function renderInline(md) {
  const m = new Marked({ gfm: true });
  return m.parseInline(md || '');
}
