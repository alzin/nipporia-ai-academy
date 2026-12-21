# Blog guide

The blog lives at https://academy.nipporia.com/blog/. Articles are Markdown files in `blog/posts/<slug>/index.md`. `npm run build` in `blog/` turns them into static HTML (`blog/dist/`), and the Docker build copies that into the site, so every merge to `main` that touches `blog/` deploys new articles automatically.

The build also fills the "Blog" section of the course page (`landing/claude-code/index.html`, the empty `<ul class="bl-grid" id="blog-latest"></ul>`) with the three newest articles and writes the result to `dist/claude-code/index.html`, which the Docker build copies over the landing page. Keep that empty list in the landing page; the build fails without it.

The point of the blog is to bring Japanese readers who search for Claude Code and AI agents to the academy, and to be the page that Google and AI assistants (ChatGPT, Gemini, Perplexity, Google AI Overviews) quote when someone asks how to use Claude Code or where to learn it.

## Commands

```bash
cd blog
npm ci
npm run check     # validate every article, build nothing
npm run build     # build into blog/dist
npm run dev       # build including drafts and serve on http://localhost:4321/blog/
```

`check` fails on errors (missing front matter, broken internal links, images without alt text, fewer than 2 sources). Warnings (title length, description length, missing keyword in the title) don't fail but should be fixed before publishing.

An article is published when `draft` is not `true` and `published` is today or earlier (Japan time) at build time.

## Front matter

```yaml
---
title: Claude Code の始め方｜インストールから最初の依頼まで【Windows・Mac】
description: 80〜120文字。検索結果に出る説明文。読む前に答えがわかるように書く。
published: 2026-12-20
updated: 2026-12-20
factChecked: 2026-12-20
category: claude-code-basics
keyword: claude code 始め方
tags: [Claude Code, インストール, 初心者]
image: cover.webp
imageAlt: 画像の説明
author: editorial
draft: false
summary:
  - 3〜5個。質問への答えを先に書く（AI の回答に引用されやすい形）
faq:
  - q: よくある質問
    a: 2〜4文の答え。`code` や **強調** が使える
sources:
  - title: クイックスタート - Claude Code Docs
    url: https://code.claude.com/docs/ja/quickstart
    publisher: Anthropic
---
```

Categories are defined in `src/site.mjs`: `claude-code-basics`, `claude-code-features`, `ai-agents`, `build-with-ai`, `comparisons`.

## What you can use in the body

- Headings: `##` and `###` only (the title is the h1). They build the table of contents. `## 見出し {#custom-id}` sets the anchor.
- Tables: GitHub-style Markdown tables. They scroll sideways on phones.
- Code: fenced blocks with a language and an optional label, for example ```` ```powershell title="Windows（PowerShell）" ````. Highlighting is done at build time; every block gets a copy button. `bash`, `powershell` and `bat` blocks look like a terminal.
- Callouts: `:::note`, `:::tip`, `:::warning`, `:::danger`, `:::check`, each with an optional title on the first line and closed with `:::`.
- Course call-to-action: `:::cta 見出し` … `:::` renders a dark box with 「無料で登録」 and 「講座の中身を見る」. Use one in the middle of an article, where it fits the reader's next step. The end-of-article course box is added automatically.
- Images: put the file next to `index.md` and write `![alt](diagram.webp "caption")`. Width and height are read from the file. Use WebP, 1600px wide at most; covers are 1200×630 or larger.
- Keyboard keys: `<kbd>Ctrl</kbd>`.

## Accuracy rules

Every article must be 100% correct. Nothing is published on memory alone.

1. Every fact (a command, a setting name, a menu label, a plan name, a number, a date, a price, a requirement) must come from a source fetched while writing the article, and the source goes into `sources`. Prefer, in this order: the official Japanese docs (`https://code.claude.com/docs/ja/...`, index at `https://code.claude.com/docs/llms.txt`), the official English docs, Anthropic's own pages (claude.com, anthropic.com, support.claude.com), the tool vendor's official docs for other tools. Blogs and news sites are only for context, never for facts.
2. Copy commands exactly as the official docs write them. Don't invent flags, settings or file paths.
3. Don't state prices in yen unless the official page shows yen. Link to the official pricing page instead and say prices can change.
4. Write `factChecked` as the day the sources were read. When an article is updated, re-read its sources and update both `updated` and `factChecked`.
5. Keep a claims list in `blog/posts/<slug>/factcheck.md` (it is not published): each claim, the source URL, and the exact sentence in the source that backs it. A claim with no backing sentence is removed from the article.
6. If the docs and the product disagree, or something can't be confirmed, leave it out.
7. Facts about the academy (courses, number of lessons, free lessons, prices) come from `landing/claude-code/index.html`, never from memory.

## Writing rules

- Japanese, です・ます, short sentences, plain words. Write the way the landing page is written.
- Run the finished Japanese text through the `humanizer-ja` skill (`.claude/skills/humanizer-ja/`) before publishing, then re-check that no fact changed.
- Answer the searcher's question in the first screen: the description, the `summary` points and the first paragraph must already contain the answer.
- One article per search intent. Check `blog/content-calendar.md` so two articles don't compete for the same keyword.
- Use tables for comparisons and requirements, numbered steps for procedures, code blocks for every command.
- Link to at least one related article and to the course page (`/claude-code/`) where the reader's next step is to learn by video. Don't oversell; the course box at the end is enough for most articles.
- Never say the academy is made, endorsed or recommended by Anthropic. The footer carries the trademark note.

## Images

- Diagrams that explain something (where a setting lives, how a flow works) should be drawn as SVG or HTML and exported to WebP, so every label is exact.
- Every article gets a cover with its title on it. The title is never drawn by an image model: `npm run cover -- <slug>` puts the exact title from the front matter onto the illustration and writes `posts/<slug>/cover.webp` (1200×630). It splits the title at `｜` or after `？` into a big line and a smaller line; set `coverTitle: [大きい行, 小さい行]` in the front matter to choose the split yourself. It needs Chrome (set `CHROME_PATH` if it is not on the PATH) and the dev dependencies from `npm ci`.
- The illustration comes from ChatGPT in Ghaith's Chrome (Claude in Chrome tools), when the browser is reachable. Ask for a 1200x630 flat illustration on the navy #1A2659 background with orange #CC3D0A and yellow accents, with **all artwork in the right 40% and the left 60% plain empty navy** (the title goes there), and with no text, letters, numbers, logos, currency symbols, fake screenshots or user interface, and never a fake Claude interface.
- To save it: in the ChatGPT tab, draw the generated `<img>` onto a 1200x630 canvas inside a full-screen fixed overlay at the top-left of the page, take a `zoom` screenshot of exactly that region with `save_to_disk`, remove the overlay, and save the file as `blog/cover-art/<slug>.webp` (any size close to 1200x630 works; the script resizes it). Look at it before using it: if it has text or the left side is not empty, don't use it.
- Then run `npm run cover -- <slug>`, look at `cover.webp`, and set `image: cover.webp` and an `imageAlt` that starts with the title on the cover and then describes the illustration.
- If ChatGPT can't be used (the browser is not reachable, sending the prompt is blocked, or the image is wrong), still run `npm run cover -- <slug>`: without `cover-art/<slug>.*` it uses `cover-art/default.webp`, so the article still gets a titled cover. A missing illustration never blocks publishing.
- ChatGPT can also be used for topic ideas, outlines and a reader's-eye review of a draft. Nothing ChatGPT says counts as a source: every fact still comes from a page fetched in the same run.
- Real screenshots must be taken from the real product, with nothing private in them.

## Publishing flow

1. Pick the next `todo` row in `blog/content-calendar.md` and set it to `writing`.
2. Research, write, fact-check, humanize, add images.
3. A second, independent fact-check pass: re-read every source and confirm each claim word by word.
4. `npm run check` with no errors and no warnings left that can be fixed.
5. Set the row to `published` with the date, and add links to the new article from 1–3 older related articles.
6. Open a pull request titled `Blog: <title>` with the claims list in the description. Publishing is automatic: when every check passes, the scheduled writer merges its own pull request and the deploy workflow publishes the article. When a fact can't be confirmed or a check fails, the pull request stays open with `[要確認]` at the start of its title, for a person to look at.
