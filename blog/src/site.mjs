export const SITE = {
  url: 'https://academy.nipporia.com',
  name: 'Nipporia AI Academy',
  blogName: 'Nipporia AI Academy ブログ',
  blogDescription: 'Claude Code と AI エージェントの使い方を、初めての人にもわかる日本語で解説します。手順はすべて公式ドキュメントで確かめています。',
  locale: 'ja_JP',
  ogImage: 'https://academy.nipporia.com/claude-code/media/og-academy.jpg',
  logo: 'https://academy.nipporia.com/claude-code/media/og-academy.jpg',
  publisher: 'Nipporia',
  email: 'info@nipporia.com',
  gaId: 'G-Z8BNJK5E36',
  adsId: 'AW-18058706051',
  clarityId: 'zgeknqrdeg',
};

export const LINKS = {
  landing: '/claude-code/',
  register: '/register',
  login: '/login',
  freeLessons: '/classroom/course/1795069779737-c66hwbqk',
  terms: '/terms',
  privacy: '/privacy-policy',
  tokushoho: '/tokushoho',
};

export const COURSES = [
  {
    name: 'Claude Code 入門',
    lessons: 20,
    url: '/classroom/course/1795069779737-c66hwbqk',
    description: 'Claude Code をはじめて使う人のための講座です。デスクトップアプリの準備から、最初のお願い、変更の確かめ方、計画の立て方まで、順番に見ていきます。',
  },
  {
    name: 'Claude Code を自分仕様にする',
    lessons: 8,
    url: '/classroom/course/1795093146757-lmdql2pa',
    description: 'スキル、コネクタ、プラグイン、権限のルール、サブエージェント、フック。道具を少しずつ足して、Claude Code を自分の仕事に合わせていきます。',
  },
  {
    name: 'コードを書かずに、自分のサイトを作って公開する',
    lessons: 11,
    url: '/classroom/course/1795437269884-kd277y5m',
    description: 'Claude Code に頼んで自分のサイトを作り、GitHub Pages でインターネットに公開するところまで進めます。',
  },
  {
    name: 'Claude Code と作る、はじめてのスマホアプリ',
    lessons: 17,
    url: '/classroom/course/1796005166937-z4oe23nt',
    description: 'Claude Code に頼みながら、Flutter でスマホアプリ「やることメモ」を作ります。コードを書くのは Claude Code。あなたは、やりたいことを伝えて、変わったところを読んで、動かして確かめます。',
  },
  {
    name: 'Claude Code で動画を作る',
    lessons: 18,
    url: '/classroom/course/1797950000000-aivideo1',
    description: '動画の編集をしたことがない人のための講座です。Claude Code に動画用のスキルを入れて、お店や仕事のお知らせ動画を文章で頼んで作ります。ナレーション、音楽、字幕、縦型のショートまで、実際の画面を見ながら進めます。',
  },
];

export const AUTHORS = {
  editorial: {
    name: 'Nipporia AI Academy 編集部',
    role: 'Claude Code 講座の制作チーム',
    bio: 'Claude Code の動画講座（5講座・全74回）を作っているチームです。記事に書いた手順や数字は、公式ドキュメントと照らし合わせてから公開しています。',
    url: '/claude-code/',
  },
};

export const CATEGORIES = {
  'claude-code-basics': { name: 'Claude Code 入門', description: 'インストール、料金、基本の使い方など、Claude Code を始めるときに知っておきたいこと。' },
  'claude-code-features': { name: 'Claude Code の機能', description: 'CLAUDE.md、スキル、サブエージェント、フック、MCP など、Claude Code の機能をひとつずつ解説します。' },
  'ai-agents': { name: 'AI エージェント', description: 'AI エージェントや MCP、AI 駆動開発の考え方を、実例と一緒に整理します。' },
  'build-with-ai': { name: 'AI で作る', description: 'Claude Code に頼んで、Web サイトやアプリを作って公開するまでの手順。' },
  'comparisons': { name: '比較・選び方', description: 'Claude Code と他の AI ツールの違いや、プランの選び方。' },
};
