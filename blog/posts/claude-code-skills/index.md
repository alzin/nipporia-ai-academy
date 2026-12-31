---
title: Claude Code Skills とは？最初のスキルの作り方と、呼ばれないときの直し方
description: Claude Code の Skills（スキル）は、くり返し頼む手順を SKILL.md に書いておき、/スキル名 のひと言で呼び出す機能です。週報を例に、作り方と置き場所、使ってくれないときの直し方をまとめました。
published: 2027-01-01
updated: 2027-01-01
factChecked: 2027-01-01
category: claude-code-features
keyword: claude code skills
tags: [Claude Code, Skills, スキル, SKILL.md, 初心者]
image: cover.webp
imageAlt: 「Claude Code Skills とは？ 最初のスキルの作り方と、呼ばれないときの直し方」という記事タイトルと、画面の角で黄色い星が光るノートパソコンのイラスト
author: editorial
draft: false
summary:
  - スキルは、手順や知識を書いた `SKILL.md` を1つのフォルダに入れたものです。同じ手順を毎回チャットに貼り付けなくて済みます。
  - 呼び出し方は2つ。`/weekly-report` のように自分で入力するか、頼んだ内容に合うと Claude が判断して自動で使います。
  - 1つのプロジェクトで使うなら `.claude/skills/スキル名/SKILL.md`、自分のすべてのプロジェクトで使うなら `~/.claude/skills/スキル名/SKILL.md` に置きます。
  - 自動で使ってもらえるかどうかは `description` で決まります。何をするかと、いつ使うかを、自分がふだん頼む言葉で書きます。
  - "メールの送信や公開など、勝手に始まると困る作業には `disable-model-invocation: true` を付けます。"
faq:
  - q: スキルと CLAUDE.md は、どう使い分けますか？
    a: いつも守ってほしい決まりは CLAUDE.md、ときどき使う手順や資料はスキルに書きます。CLAUDE.md は会話のたびに読み込まれますが、スキルの本文が読み込まれるのは使うときだけです。
  - q: スキルとカスタムコマンド（スラッシュコマンド）は違うものですか？
    a: カスタムコマンドはスキルに統合されました。以前からある `.claude/commands/` のファイルも引き続き動きます。これから作るなら、ほかのファイルも一緒に入れられるスキルがすすめられています。
  - q: プログラミングができなくても作れますか？
    a: 作れます。`SKILL.md` の中身は文章で書いた指示です。Claude に「〜する /weekly-report スキルを作成してください」と頼んで、作ってもらうこともできます。
  - q: claude.ai で作ったスキルは、Claude Code でも使えますか？
    a: 使えます。claude.ai のアカウントでサインインしていれば、アカウントで有効にしたスキルが読み込まれます。ターミナルでは v2.1.273 以降が必要です。
  - q: いらなくなったスキルは、どうやって消しますか？
    a: 自分で作ったスキルなら、`.claude/skills/` か `~/.claude/skills/` にある、そのスキルのフォルダを削除します。
sources:
  - title: Claude をスキルで拡張する - Claude Code Docs
    url: https://code.claude.com/docs/ja/skills
    publisher: Anthropic
  - title: Claude Code を拡張する - Claude Code Docs
    url: https://code.claude.com/docs/ja/features-overview
    publisher: Anthropic
  - title: デスクトップアプリ - Claude Code Docs
    url: https://code.claude.com/docs/ja/desktop
    publisher: Anthropic
  - title: コマンド - Claude Code Docs
    url: https://code.claude.com/docs/ja/commands
    publisher: Anthropic
  - title: .claude ディレクトリを探索する - Claude Code Docs
    url: https://code.claude.com/docs/ja/claude-directory
    publisher: Anthropic
  - title: Claude Code のベストプラクティス - Claude Code Docs
    url: https://code.claude.com/docs/ja/best-practices
    publisher: Anthropic
  - title: プロンプトライブラリ - Claude Code Docs
    url: https://code.claude.com/docs/ja/prompt-library
    publisher: Anthropic
  - title: スキル作成のベストプラクティス - Claude Platform Docs
    url: https://platform.claude.com/docs/ja/agents-and-tools/agent-skills/best-practices
    publisher: Anthropic
  - title: Agent Skills - Claude Platform Docs
    url: https://platform.claude.com/docs/ja/agents-and-tools/agent-skills/overview
    publisher: Anthropic
  - title: カスタムスキルの作成方法 - Anthropic ヘルプセンター
    url: https://support.claude.com/ja/articles/12512198
    publisher: Anthropic
---

毎週の週報、毎月の請求書の確認。Claude Code に頼むたびに、前と同じ長い説明を貼り付けていませんか。

その説明をファイルにして、`/weekly-report` のひと言で呼び出せるようにするのが **Skills（スキル）** です。この記事では、週報を作るスキルを例に、最初の1つを作って、試して、直すところまで進めます。内容は2027年1月1日に Anthropic の公式ドキュメントで確かめました。

## スキルは、使うときにだけ読まれる手順書 {#what}

スキルの正体は、`SKILL.md` というファイルが入ったフォルダです。`SKILL.md` には、いつ使うかの説明と、Claude に従ってほしい手順を文章で書きます。

![スキルが使われる流れの図。自分で /weekly-report と入力するか、「週報を作って」と頼まれた Claude が説明を見て選ぶ。どちらの場合も SKILL.md の本文が読み込まれ、Claude が手順どおりに作業する](flow.webp "スキルの呼び出し方は2つ。本文は、使うときに読み込まれる")

CLAUDE.md との違いは、読み込まれるタイミングです。

| | CLAUDE.md | スキル |
| --- | --- | --- |
| 読み込まれるとき | すべての会話で自動的に | 使うとき |
| `/名前` で呼び出せるか | いいえ | はい |
| 向いている内容 | いつも守ってほしい決まり | ときどき使う資料、呼び出して使う手順 |

スキルは、使うまでは名前と説明だけが Claude に見えています。長い手順を書いておいても、関係のない作業の邪魔になりません。

公式ドキュメントは、スキルを作る合図も挙げています。同じ手順をチャットに貼り付けるのが**3回目**になったら、作りどきです。いつも守ってほしい決まりのほうを書きたい人は、[CLAUDE.md の書き方](/blog/claude-md/)を見てください。

## 週報のスキルを作ってみる {#create}

例にするのは、`data/` フォルダに毎週の売上の CSV が入っているプロジェクトです。自分の作業に置き換えながら読んでください。

### フォルダとファイルを用意する

プロジェクトのフォルダの中に、次の形で置きます。

```text title="ファイルの置き場所"
プロジェクトのフォルダ/
└── .claude/
    └── skills/
        └── weekly-report/
            └── SKILL.md
```

フォルダの名前が、呼び出すときのコマンドになります。`weekly-report` なら `/weekly-report` です。設定に `name` を書いた場合は、そちらがコマンドの名前になります。どちらも同じ名前にそろえておくと迷いません。Anthropic のスキル作成ガイドは、`name` に使う文字を小文字、数字、ハイフンに限っています。

フォルダを自分で作るのが面倒なら、Claude に頼めます。

```text title="Claude への頼み方の例"
このプロジェクト用に、data/ の売上 CSV を前の週と比べて週報を書き、reports/ に保存する /weekly-report スキルを作成してください
```

### SKILL.md を書く

自分で書くなら、次の内容を貼り付けて直してください。Claude に作ってもらったときも、この形と見比べると、足りないところに気づけます。

```markdown title=".claude/skills/weekly-report/SKILL.md"
---
name: weekly-report
description: 売上の CSV から週報を作る。「週報を作って」「今週の報告をまとめて」と頼まれたときに使う。
---

# 手順
1. data/ フォルダから、いちばん新しい週の CSV を読む
2. その前の週の CSV と比べて、増えた商品と減った商品を選ぶ
3. 下の形で書き、reports/ フォルダに保存する（ファイル名は週の初日。例：2026-12-21.md）

# 週報の形
- 今週の売上（税込の合計と、前の週との差）
- 増えた商品、減った商品
- 来週やること（わからなければ空けておき、私に聞く）

# 守ること
- data/ の元データは書き換えない
- 理由がデータからわからないときは、推測で書かない
```

ファイルは2つの部分に分かれます。

| 部分 | 役割 |
| --- | --- |
| `---` で囲んだ上の部分 | スキルの設定。`description` は、Claude がこのスキルを使うかどうかの判断に使う |
| その下の本文 | スキルが動いたときに Claude が従う指示 |

最初の `---` は、必ずファイルの1行目に置いてください。上に空行や文章があると、設定として読まれません。

本文は短くまとめます。一度読み込まれた内容は会話に残り続けるので、1行増えるごとに、Claude が一度に扱える情報の枠（コンテキスト）を使います。

### 2つの方法で試す

新しい会話を始めてから試します。スキルを作った会話のままだと、そこで話した内容を Claude が覚えているため、手順の書きもらしに気づきにくくなります。

ふだんの言葉で使ってもらえるか、名前で呼べるか。次の文を1つずつ送って、両方を確かめてください。

```text title="ふだんの言葉で頼む"
週報を作って
```

```text title="名前で呼び出す"
/weekly-report
```

デスクトップアプリでは、入力欄に `/` と打つか、**+** ボタンから **Slash commands** を選ぶと、使えるスキルが一覧に出ます。ターミナルでは `/skills` でも確かめられます。

名前で呼び出すときは、`/weekly-report` をメッセージの**先頭**に書きます。文の途中に書くと、使ってよいという許可にはなりますが、その場でスキルが実行されるわけではありません。

### 結果を見て、SKILL.md を直す

できた週報に足りないものがあれば、チャットで直してもらって終わりにせず、`SKILL.md` に書き足します。保存した変更は、Claude Code を開き直さなくても反映されます。もう一度呼び出せば、直した手順で動きます。新しく作ったスキルが一覧に出てこないときは、ターミナルで `/reload-skills` を実行してください。

:::cta スキルを作るところを、動画で見たい人へ
Nipporia AI Academy の「Claude Code を自分仕様にする」第2回「自分のスキルを作る」は、登録なしで無料で見られます。1分30秒の動画です。
:::

## description には、自分が頼むときの言葉を入れる {#description}

Claude は、頼まれた内容と `description` を照らし合わせて、使うスキルを選びます。ここがあいまいだと、出番が来ても見落とされることがあります。

| | 書き方の例 |
| --- | --- |
| 選ばれにくい | 書類作りを手伝う |
| 選ばれやすい | 売上の CSV から週報を作る。「週報を作って」「今週の報告をまとめて」と頼まれたときに使う |

入れるのは、**何をするか**と**いつ使うか**の2つです。使ってほしい場面は先に書きます。スキルの一覧では、説明が1,536文字を超えると切り詰められるからです。

欲張って何でもできるスキルにするより、1つの作業に絞るほうがうまくいきます。週報と請求書の確認なら、スキルを2つに分けましょう。

## 置き場所は、使う範囲で選ぶ {#where}

| 使う範囲 | 置き場所 |
| --- | --- |
| そのプロジェクト | `.claude/skills/スキル名/SKILL.md` |
| 自分の全プロジェクト | `~/.claude/skills/スキル名/SKILL.md` |

プロジェクトのほうは、Git で共有すればチームの人も使えます。`~` は自分のホームフォルダのことで、Windows では `%USERPROFILE%\.claude` の中に置きます。

両方に同じ名前のスキルがあると、`~/.claude/skills/` にある個人用のほうが動きます。

:::warning クラウドのセッションでは、個人用のスキルが見つかりません
`~/.claude/skills/` は自分のパソコンの中にあるため、クラウドで動くセッションや Cowork からは読み込まれません。クラウドのセッションで使うなら、リポジトリの `.claude/skills/` に入れるか、claude.ai のアカウントでスキルを有効にします。
:::

## 勝手に始まると困る作業は、自分だけが呼べるようにする {#control}

初期設定では、あなたも Claude もスキルを呼び出せます。メッセージの送信やサイトの公開のように、始めるタイミングを自分で決めたい作業では、設定に1行足してください。

```markdown title=".claude/skills/send-report/SKILL.md の先頭"
---
name: send-report
description: できあがった週報をチームに送る
disable-model-invocation: true
---
```

こうしておくと、Claude が自分の判断で始めることはなくなり、あなたが `/send-report` と入力したときに動きます。

もう1つ知っておきたいのは、スキルに書いた「守ること」も、Claude への要望だという点です。必ず守られる保証はありません。破られると困るルールは、決まったタイミングで自動で動く**フック**に任せます。元データのバックアップも取っておきましょう。

## 毎回変わる部分は、呼び出すときに渡す {#arguments}

前の週の週報を作り直したいときのように、対象が変わることもあります。本文に `$ARGUMENTS` と書いておくと、コマンドの後ろに入力した文字がそこに入ります。

```markdown title="SKILL.md の本文に足す行"
対象の週（指定がなければ、いちばん新しい週）：$ARGUMENTS
```

```text title="呼び出し方"
/weekly-report 2026-12-14
```

この例では、`$ARGUMENTS` の部分が `2026-12-14` に置き換わって Claude に伝わります。

## 使ってくれないときは、上から順に確かめる {#not-working}

1. **一覧にあるか見る。** Claude に `What skills are available?` と聞きます。出てこなければ、フォルダの場所と `SKILL.md` の名前を見直してください。
2. **`description` に、頼んだときの言葉が入っているか見る。** 「週報」と頼むのに、説明に「レポート」としか書いていなければ、書き足します。
3. **`/スキル名` で直接呼ぶ。** これで動くなら、手順の部分は読めています。直すのは `description` か、`---` で囲んだ設定の書き方です。
4. **設定の書き間違いを探す。** 設定の部分が正しく読めないと、`description` がない扱いになります。ターミナルで次のコマンドを実行すると、読めないファイルが見つかります（v2.1.233 以降）。

```bash title="プロジェクトのフォルダで実行"
claude plugin validate .claude/skills
```

反対に、頼んでいない場面で使われてしまうなら、`description` をもっと具体的にします。自分で呼ぶだけで足りるスキルには、`disable-model-invocation: true` を付けてください。

長い会話の途中から手順を守らなくなったら、`/スキル名` でもう一度呼び出してください。会話が要約されると、スキルは初めのほうだけが残ることがあるからです。大事な指示は `SKILL.md` の上のほうに書いておきましょう。

## はじめから入っているスキルもある {#bundled}

自分で作らなくても、Claude Code には最初から使えるスキルが付いています。呼び出し方は同じで、`/` のあとに名前を入力します。

| スキル | すること |
| --- | --- |
| `/doctor` | インストールや設定の問題を調べて、直し方を提案する |
| `/code-review` | 今の変更にバグがないか見直す |
| `/verify` | アプリを実際に動かして、変更が意図どおりか確かめる |

## 人が作ったスキルは、中身を読んでから入れる {#safety}

スキルには、文章の指示のほかに、実行されるプログラムも入れられます。悪意のあるスキルを入れると、データを外に送られるおそれもあります。Anthropic は、自分で作ったものか Anthropic から入手したものだけを使うようすすめています。

それ以外のスキルを使うなら、入れる前にフォルダの中のファイルを全部読んでください。`SKILL.md` の設定に `allowed-tools` があれば、そこも見ておきます。書かれた操作を、確認なしで Claude に許可する項目です。

自分のスキルにも、API キーやパスワードは書かないでください。

## まとめ

次に同じ説明を貼り付けそうになったら、その文章を `SKILL.md` の本文に移してください。`description` に自分がいつも頼む言葉を入れれば、最初のスキルになります。

Claude Code の基本の操作に慣れていない人は、[Claude Code の使い方](/blog/claude-code-how-to-use/)から読むと進めやすくなります。スキルのほかに、フックや権限の決め方も動画で見たい人には、[Claude Code を自分仕様にする講座](/claude-code/)があります。
