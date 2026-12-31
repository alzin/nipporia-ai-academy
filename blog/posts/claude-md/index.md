---
title: CLAUDE.md とは？書き方と置き場所、コピーして使えるテンプレート
description: CLAUDE.md は、Claude Code が会話を始めるたびに読む指示のファイルです。置き場所、/init での作り方、書くことと書かないこと、日本語のテンプレート、守ってくれないときの確かめ方を、公式ドキュメントをもとにまとめました。
published: 2026-12-28
updated: 2026-12-28
factChecked: 2026-12-28
category: claude-code-features
keyword: claude md
tags: [CLAUDE.md, Claude Code, クロードコード, テンプレート, 初心者]
image: cover.webp
imageAlt: 「CLAUDE.md とは？ 書き方と置き場所、コピーして使えるテンプレート」という記事タイトルと、チェックマークの付いたメモが入った黄色いフォルダと鉛筆のイラスト
author: editorial
draft: false
summary:
  - CLAUDE.md は、Claude Code への指示を書いておくテキストファイルです。Claude は会話（セッション）を始めるたびにこれを読みます。
  - プロジェクトの決まりは、プロジェクトのフォルダに `CLAUDE.md` という名前で置きます。自分のすべてのプロジェクトに効かせたい好みは `~/.claude/CLAUDE.md` に書きます。
  - ターミナルで `/init` を実行すると、Claude がフォルダの中身を調べて最初の版を作ります。
  - 書くのは、Claude がファイルを読んでもわからないことだけ。公式ドキュメントの目安は200行以下です。
  - CLAUDE.md はお願いであり、強制ではありません。例外を許せないルールは、フックや権限の設定で止めます。
faq:
  - q: CLAUDE.md は日本語で書いてもいいですか？
    a: 日本語で書けます。公式ドキュメントの日本語版にも、日本語で書いた CLAUDE.md の例が載っています。「2 スペースのインデントを使用する」のように、守れたかどうかを確かめられる文にすると、従ってもらいやすくなります。
  - q: CLAUDE.md はいつ作ればいいですか？
    a: Claude が同じ間違いを2回したときや、前にも伝えた説明をもう一度入力したときが、作りどきです。`/init` で最初の版を作って、そこに書き足していく方法もあります。
  - q: README.md とは何が違いますか？
    a: CLAUDE.md は Claude への指示を書くファイルで、会話を始めるたびに読まれます。README.md の内容も一緒に読ませたいときは、CLAUDE.md の中に `@README.md` と書くと取り込めます。
  - q: チャットで「覚えておいて」と頼むのとは違いますか？
    a: 違います。覚えておいてと頼んだ内容は、Claude が自分で書く「自動メモリ」に保存されます。CLAUDE.md に書いてほしいときは、「これを CLAUDE.md に追加して」とはっきり頼んでください。
  - q: CLAUDE.md に書いたことは必ず守られますか？
    a: 必ずではありません。CLAUDE.md は Claude が読んで従おうとする指示で、強制する仕組みではないからです。必ず止めたい操作には、フックや権限の拒否ルールを使います。
sources:
  - title: Claude があなたのプロジェクトを記憶する方法 - Claude Code Docs
    url: https://code.claude.com/docs/ja/memory
    publisher: Anthropic
  - title: Claude Code のベストプラクティス - Claude Code Docs
    url: https://code.claude.com/docs/ja/best-practices
    publisher: Anthropic
  - title: .claude ディレクトリを探索する - Claude Code Docs
    url: https://code.claude.com/docs/ja/claude-directory
    publisher: Anthropic
  - title: Claude Code を拡張する - Claude Code Docs
    url: https://code.claude.com/docs/ja/features-overview
    publisher: Anthropic
  - title: コンテキストウィンドウを探索する - Claude Code Docs
    url: https://code.claude.com/docs/ja/context-window
    publisher: Anthropic
  - title: 用語集 - Claude Code Docs
    url: https://code.claude.com/docs/ja/glossary
    publisher: Anthropic
  - title: プロンプトライブラリ - Claude Code Docs
    url: https://code.claude.com/docs/ja/prompt-library
    publisher: Anthropic
  - title: デスクトップアプリ - Claude Code Docs
    url: https://code.claude.com/docs/ja/desktop
    publisher: Anthropic
  - title: デスクトップアプリを始める - Claude Code Docs
    url: https://code.claude.com/docs/ja/desktop-quickstart
    publisher: Anthropic
  - title: CLAUDE.md ファイルの使用 - Claude リソース
    url: https://claude.com/ja/resources/articles/using-claude-md-files
    publisher: Anthropic
---

「インデントは2スペースで」「このフォルダは触らないで」。Claude Code に、昨日と同じ説明をまた打ち込んでいませんか。

その説明を書いておくファイルが **CLAUDE.md** です。Claude は会話を始めるたびにこのファイルを読むので、決まりごとを毎回伝え直す手間がなくなります。この記事では、置き場所と作り方を確かめてから、コピーして直せるテンプレートで1つ作るところまで進めます。内容は2026年12月28日に Anthropic の公式ドキュメントで確かめました。

## CLAUDE.md は、Claude が毎回最初に読む指示書 {#what}

Claude Code の会話は、毎回まっさらな状態から始まります。前の会話で伝えたことを次に引き継ぐ仕組みは2つあり、その片方が CLAUDE.md です。

| | CLAUDE.md | 自動メモリ |
| --- | --- | --- |
| 書く人 | あなた | Claude |
| 中身 | 指示とルール | 学んだこととパターン |
| 向いている内容 | コーディングの決まり、作業の流れ、プロジェクトの構成 | あなたの好み、Claude に伝えた修正 |

形式はマークダウンで、中身はふつうのテキストです。必須の書式はありません。`#` で見出し、`-` で箇条書きを作れれば足ります。

会話が長くなると、Claude Code はそれまでのやりとりを要約します。チャットで伝えただけの細かい指示は、このとき失われるかもしれません。プロジェクトの一番上に置いた CLAUDE.md なら、要約のあとにファイルから読み直されます。

## 置き場所で、効く範囲が変わる {#where}

![CLAUDE.md の置き場所の図。ホームフォルダの .claude/CLAUDE.md は自分のすべてのプロジェクトで毎回読まれる。プロジェクトのフォルダの CLAUDE.md はチームで共有して毎回読まれる。CLAUDE.local.md は自分だけのもので毎回読まれる。サブフォルダの api/CLAUDE.md は、そのフォルダのファイルを扱うときに読まれる](places.webp "CLAUDE.md の置き場所と、読まれるタイミング")

最初の1つは、プロジェクトのフォルダの直下に置けば十分です。

| 置き場所 | 効く範囲 | 書くこと |
| --- | --- | --- |
| `CLAUDE.md`（または `.claude/CLAUDE.md`） | そのプロジェクト。Git などで共有すればチーム全員 | プロジェクトの決まり、使うコマンド |
| `CLAUDE.local.md` | そのプロジェクトの自分だけ | 自分用のテストデータや URL |
| `~/.claude/CLAUDE.md` | 自分のすべてのプロジェクト | 答え方の好みなど、どこでも使うもの |

`~` は自分のホームフォルダのことです。Windows では `%USERPROFILE%\.claude` フォルダの中に置きます。`CLAUDE.local.md` は、共有されないように `.gitignore` に書き足しておきましょう。

複数の場所に置いた場合、どれかが別のどれかを上書きするわけではありません。全部つなげて読まれます。食い違うことを書くと Claude がどちらに従うかは決まっていないので、同じ話題は1か所にまとめてください。

会社のパソコンでは、管理者が全員向けに用意した CLAUDE.md が別に読まれることもあります。

## 作り方は3つ {#create}

### ターミナルなら `/init`

プロジェクトのフォルダで Claude Code を起動して、`/init` と入力します。

```bash
cd your-project
claude
```

```text title="Claude Code の入力欄"
/init
```

Claude がフォルダの中身を調べ、見つけたコマンドや決まりごとを書いた CLAUDE.md を作ります。すでにファイルがあるときは、上書きせずに改善点を提案してくれます。

できあがったものは下書きです。公式のベストプラクティスには、そこからの作業は「主に行を削ること」とあります。読まなくても困らない行は消しましょう。

### デスクトップアプリなら、頼むか「Instructions」を開く

デスクトップアプリでは、言葉で頼めば作ってもらえます。

```text title="頼み方の例"
このフォルダのための CLAUDE.md を作ってください
```

もう1つの入り口は、チャットの横のパネルにある **Environment** カードです。ローカルの会話でここに **Instructions** が出ていれば、CLAUDE.md を見たり直したりできます。空のときは **Draft for me** を押すと、Claude がフォルダの中身から下書きを提案します。使うには、有料プラン（Pro、Max、Ultra、Team、Enterprise のどれか）と Claude Desktop v18.19841.0 以降が必要です。

### 自分で書くなら `/memory`

ターミナルで `/memory` と入力すると、CLAUDE.md の場所が一覧で出ます。選べばエディタで開き、まだないファイルならその場で作ってくれます。

## 書くのは、Claude が自分では見つけられないこと {#what-to-write}

Claude は作業のたびにファイルを読むので、フォルダの構成や使っている道具は自分で把握できます。公式ドキュメントは、書く前に次の2つを自分に聞くようすすめています。

1. コードを読めば見つけられるか
2. 実際に探しに行くか

両方とも「はい」なら、書かなくてかまいません。

| 書く | 書かない |
| --- | --- |
| 確かめるためのコマンド（テストの実行方法など） | ファイルを見ればわかるフォルダ構成の説明 |
| 会議で決めたなど、ファイルに残っていない決定 | 1つの作業でしか使わない長い手順 |
| まねしてほしくない古い書き方 | API キーやパスワードなどの認証情報 |
| すでに2回直してもらったこと | 「きれいに書いて」のようなあいまいな希望 |

もう1つのこつは、**守れたかどうかを確かめられる言葉で書く**ことです。公式ドキュメントの例を並べます。

| あいまいな書き方 | 確かめられる書き方 |
| --- | --- |
| コードを適切にフォーマットする | 2 スペースのインデントを使用する |
| 変更をテストする | コミット前に `npm test` を実行する |
| ファイルを整理しておく | API ハンドラーは `src/api/handlers/` に存在する |

:::danger 認証情報は書かない
API キー、パスワード、データベースの接続情報は CLAUDE.md に入れないでください。Anthropic も、公開されてもよい文書として扱うよう案内しています。
:::

## コピーして使えるテンプレート {#template}

公式ドキュメントの考え方に沿って、この記事のために用意したひな形です。（ ）の中を自分の内容に置き換え、当てはまらない行は消してください。

```markdown title="サイトやアプリ向け"
# このプロジェクト
- （何を作っているか。例：カフェの紹介サイト）

# 確かめ方
- （実行するコマンド。例：npm test）

# 決まりごと
- （例：インデントは2スペース）
- （例：写真は images/ に置く）
- （例：新しいライブラリは確認してから入れる）

# 間違えやすいところ
- （例：old/ は使用中だが見本にしない）
```

コードのないフォルダでも、形は同じです。毎月の報告書を作るフォルダなら、こう書けます。

```markdown title="書類のフォルダ向け"
# このフォルダ
- 毎月の売上報告書を作る

# 決まりごと
- 報告書は reports/2026-12.md の形で保存する
- 金額は税込で書き、税込と明記する
- data/ の元データは書き換えない

# 間違えやすいところ
- 「先月」は、報告書の対象の月の前の月を指す
```

保存したら新しい会話を始め、ターミナルで次のコマンドを入力します。**Memory files** の一覧に CLAUDE.md が出ていれば、読み込まれています。

```text title="Claude Code の入力欄"
/context all
```

:::cta CLAUDE.md を、短い動画でも見ておきたい人へ
Nipporia AI Academy の「Claude Code 入門」第12回「CLAUDE.md でプロジェクトのルールを伝える」は、登録なしで無料で見られます。1分23秒の動画です。
:::

## 同じ注意を2回したら、書き足す {#grow}

最初から完璧なものを書こうとしなくて大丈夫です。Claude が同じ間違いを2回したら、その場でルールにしてもらいます。

```text title="間違いをルールに変える"
このプロジェクトは名前付きエクスポートを使っているのに、デフォルトエクスポートを使うことが繰り返されています。同じことが起きないように CLAUDE.md にルールを追加してください
```

```text title="作業の終わりに"
このセッションで行ったことを要約し、CLAUDE.md に追加すべき内容を提案してください
```

どちらも公式のプロンプトライブラリにある文です。1つ目はコードの書き方の例なので、自分が直してほしい点に置き換えて使ってください。ふだんの作業での頼み方は、[Claude Code の使い方](/blog/claude-code-how-to-use/)で説明しています。

## 長くなったら、読む場面で分ける {#split}

CLAUDE.md は1つのファイルにつき200行以下が目安です。すべての会話で読み込まれるため、長いほど、Claude が一度に扱える情報の枠（コンテキスト）を多く使います。指示も守られにくくなります。

| 移す先 | 向いている内容 | 読まれるとき |
| --- | --- | --- |
| ルールのファイル | 一部のファイルだけの決まり | 当てはまるファイルを扱うとき |
| スキル | 長い手順 | 呼び出したとき、または Claude が必要と判断したとき |
| フックの設定 | 必ず実行したいこと | 決めたタイミングで自動で動く |

ルールのファイルは `.claude/rules/`、スキルは `.claude/skills/` に置きます。スキルの作り方は、[Claude Code Skills の記事](/blog/claude-code-skills/)にまとめました。ルールのファイルの先頭に `paths` を書くと、読まれる場面を絞れます。次の例なら、`src/api/` の TypeScript ファイルを扱うときだけです。

```markdown title=".claude/rules/api.md"
---
paths:
  - "src/api/**/*.ts"
---
- 新しいエンドポイントを作ったら openapi.yaml にも追記する
```

:::note 「@」で分けても、読む量は減りません
CLAUDE.md に `@docs/rules.md` のように書くと、別のファイルを取り込めます。整理には役立ちますが、取り込んだファイルも一緒に読み込まれるので、コンテキストの節約にはなりません。
:::

## 書いたのに守ってくれないとき {#not-working}

上から順に確かめてください。

1. ターミナルで `/context all` を実行し、**Memory files** に CLAUDE.md があるか見る。なければ Claude には見えていないので、置き場所を直します。サブフォルダの CLAUDE.md は、この一覧には出ません。読み込まれたときに、ファイルの場所を示す `Loaded` の行がターミナルに出ます。
2. 指示を具体的にする。守れたかどうかを、あとから確かめられる文にします。
3. 食い違う指示を探す。`/doctor prompt-audit` を実行すると、古い指示や矛盾する指示を Claude が探して報告します（v2.1.283 以降）。直すよう頼むまで、ファイルは変わりません。
4. 行を減らす。長すぎると、大事な1行が埋もれます。

それでも守られない行や、一度でも破られたら困るルールは、CLAUDE.md に置く内容ではありません。「重要」と付け足すより、**フック**（決まったタイミングで動くコマンド）や**権限の拒否ルール**に移します。こちらは Claude の判断に関係なく、Claude Code が適用します。

テンプレートの「元データは書き換えない」も同じです。書いておけばたいていは守られますが、保証はありません。消えて困るデータは、バックアップも取っておいてください。

## AGENTS.md がすでにあるなら {#agents-md}

`AGENTS.md` は、AI のコーディングツール全般に向けた指示のファイルです。CLAUDE.md がないプロジェクトなら、Claude Code は代わりに `AGENTS.md` を読みます（v2.1.277 以降）。

気をつけたいのは、あとから CLAUDE.md や CLAUDE.local.md を足したときです。初期設定では `AGENTS.md` が読まれなくなります。両方読ませるには、CLAUDE.md の先頭で取り込んでください。

```markdown title="CLAUDE.md"
@AGENTS.md

# Claude Code だけの決まり
- （ここに書く）
```

## まとめ

最近 Claude Code に2回以上伝えたことを、1つ思い出してください。それを1行にして、プロジェクトのフォルダの CLAUDE.md に書けば始められます。残りは、同じ注意を繰り返したときに足していけば間に合います。

まだ Claude Code を入れていない人は、[Claude Code の始め方](/blog/claude-code-getting-started/)からどうぞ。動画で順番に覚えたい人には、[Claude Code 入門の講座](/claude-code/)もあります。
