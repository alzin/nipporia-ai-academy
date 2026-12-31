---
title: Claude Code の使い方｜初心者が最初に覚える、頼み方と変更の確かめ方
description: Claude Code の使い方を、頼む・確かめる・直してもらうの順にまとめました。伝わる頼み方、権限モードの選び方、差分の見方、変更の戻し方、計画の立て方、前の会話の続け方まで、公式ドキュメントで確かめています。
published: 2026-12-23
updated: 2026-12-23
factChecked: 2026-12-23
category: claude-code-basics
keyword: claude code 使い方
tags: [Claude Code, クロードコード, 使い方, 初心者, 権限モード]
image: cover.webp
imageAlt: 「Claude Code の使い方 初心者が最初に覚える、頼み方と変更の確かめ方」という記事タイトルと、ふきだしとチェックマークの付いた書類、虫めがねを矢印の輪でつないだイラスト
author: editorial
draft: false
summary:
  - Claude Code の使い方の基本は、フォルダを開いて言葉で頼み、変更を確かめて、違うところを直してもらう、の繰り返しです。
  - 頼むときは、対象のファイル、起きていること、どうなれば完了かを書きます。ファイルは `@` で指定できます。
  - 設定を変えていなければ、ターミナルの新しいセッションは auto モードで始まります（v2.1.283 以降）。ファイルが変わる前に自分で確認したいときは、<kbd>Shift</kbd>+<kbd>Tab</kbd> で Manual モードに切り替えます。
  - 途中で止めるときは <kbd>Esc</kbd>、Claude が編集したファイルを戻すときは `/rewind` を使います。
  - 前の会話の続きは `claude -c`、別の作業に移るときは `/clear` です。
faq:
  - q: Claude Code には日本語で頼めますか？
    a: 頼めます。公式ドキュメントの日本語版にあるプロンプトライブラリには、日本語で書かれた依頼の例が並んでいて、コピーして使えます。ファイル名や数値は自分のものに置き換えてください。
  - q: プログラミングができなくても使えますか？
    a: 使えます。やりたいことは、ふだんの言葉で書けば伝わります。デスクトップアプリなら、ターミナルを開かずに頼んで、変更を画面で確かめられます。ただし、提案されたコードやコマンドが安全かどうかを承認の前に確かめるのは、使う人の責任です。
  - q: Claude Code が勝手にファイルを書き換えることはありますか？
    a: 権限モードによって変わります。Manual モードなら、ファイルの編集やコマンドの実行の前に確認を求めてきます。auto モードと Accept edits モードでは、作業フォルダの中のファイルは一部を除いて確認なしで編集されます。
  - q: 変更を元に戻せますか？
    a: 戻せます。ターミナルでは `/rewind` を実行して、戻したい時点を選びます。ただし、コマンドだけが変更したファイルは戻せません。大事なプロジェクトは Git などのバージョン管理も使ってください。
  - q: 使い方がわからなくなったら、どこを見ればいいですか？
    a: Claude Code にそのまま聞けます。「Claude Code のドキュメントを確認して」と付けると、最新のドキュメントに基づいて答えてくれます。ターミナルで `/powerup` を実行すると、動くデモの付いた短いレッスンも受けられます。
sources:
  - title: クイックスタート - Claude Code Docs
    url: https://code.claude.com/docs/ja/quickstart
    publisher: Anthropic
  - title: Claude Code の仕組み - Claude Code Docs
    url: https://code.claude.com/docs/ja/how-claude-code-works
    publisher: Anthropic
  - title: Claude Code のベストプラクティス - Claude Code Docs
    url: https://code.claude.com/docs/ja/best-practices
    publisher: Anthropic
  - title: 一般的なワークフロー - Claude Code Docs
    url: https://code.claude.com/docs/ja/common-workflows
    publisher: Anthropic
  - title: プロンプトライブラリ - Claude Code Docs
    url: https://code.claude.com/docs/ja/prompt-library
    publisher: Anthropic
  - title: 権限モードを選択する - Claude Code Docs
    url: https://code.claude.com/docs/ja/permission-modes
    publisher: Anthropic
  - title: 権限を設定する - Claude Code Docs
    url: https://code.claude.com/docs/ja/permissions
    publisher: Anthropic
  - title: セキュリティ - Claude Code Docs
    url: https://code.claude.com/docs/ja/security
    publisher: Anthropic
  - title: デスクトップアプリを始める - Claude Code Docs
    url: https://code.claude.com/docs/ja/desktop-quickstart
    publisher: Anthropic
  - title: デスクトップアプリ - Claude Code Docs
    url: https://code.claude.com/docs/ja/desktop
    publisher: Anthropic
  - title: インタラクティブモード - Claude Code Docs
    url: https://code.claude.com/docs/ja/interactive-mode
    publisher: Anthropic
  - title: チェックポイント - Claude Code Docs
    url: https://code.claude.com/docs/ja/checkpointing
    publisher: Anthropic
  - title: セッションの管理 - Claude Code Docs
    url: https://code.claude.com/docs/ja/sessions
    publisher: Anthropic
  - title: コマンド - Claude Code Docs
    url: https://code.claude.com/docs/ja/commands
    publisher: Anthropic
  - title: コストを効果的に管理する - Claude Code Docs
    url: https://code.claude.com/docs/ja/costs
    publisher: Anthropic
  - title: Claude があなたのプロジェクトを記憶する方法 - Claude Code Docs
    url: https://code.claude.com/docs/ja/memory
    publisher: Anthropic
---

Claude Code（クロードコード）を入れてはみたものの、入力欄の前で手が止まっていませんか。何を書けばいいのか、変更をそのまま受け入れていいのか、失敗したら戻せるのか。

使い方の基本は、**言葉で頼む、変更を確かめる、違うところを直してもらう**、の繰り返しです。この記事では、毎日の作業でこの順番に出てくる操作を、ターミナルとデスクトップアプリの両方で説明します。内容は2026年12月23日に Anthropic の公式ドキュメントで確かめました。

インストールがまだなら、先に [Claude Code の始め方](/blog/claude-code-getting-started/) を見てください。Windows で入らないときは、[Claude Code を Windows で使う](/blog/claude-code-windows/) にエラーごとの直し方があります。

## 毎日の流れは「頼む・確かめる・直す・区切る」 {#daily-flow}

![Claude Code の毎日の流れの図。1 頼む、2 確かめる、3 直す・戻す、4 区切る の順に矢印でつながり、3 から 2 へ戻る矢印がある](flow.webp "Claude Code を使うときの基本の流れ")

Claude Code は、頼まれるとファイルを読み、変更を加え、結果を確かめるところまで自分で進めます。あなたは途中でいつでも止めたり、方向を変えたりできます。

公式ドキュメントでは、Claude ができることを次のように分けています。

| できること | 中身 |
| --- | --- |
| ファイル操作 | ファイルを読む、コードを編集する、新しいファイルを作る、名前を変えて整理する |
| 検索 | ファイルを探す、ファイルの中身を検索する |
| 実行 | コマンドを実行する、サーバーを起動する、テストを実行する、Git を使う |
| Web | Web を検索する、ドキュメントを取ってくる、エラーメッセージを調べる |

コードのフォルダでなくても使えます。メモや文書を入れたフォルダで起動すれば、中身の検索や編集、整理を頼めます。

## フォルダを開いて始める {#start}

始めるときは、Claude に作業してもらうフォルダを選びます。

| | ターミナル | デスクトップアプリ |
| --- | --- | --- |
| 始め方 | フォルダに移動して `claude` と入力 | **Code** タブで環境に **Local**、続けてフォルダを選ぶ |
| 頼み方 | 入力して <kbd>Enter</kbd> | 入力して <kbd>Enter</kbd> |
| 変更を見る場所 | 確認の表示、`/diff` | 差分ビュー |
| 確認の細かさを変える | <kbd>Shift</kbd>+<kbd>Tab</kbd> | 入力欄の下のモードセレクタ |

```bash
cd /path/to/your/project
claude
```

`/path/to/your/project` は、自分のフォルダの場所に置き換えてください。公式ドキュメントは、よく知っている小さなプロジェクトから始めることをすすめています。

## 頼むときは、場所と症状と「完了の形」を書く {#ask}

慣れないうちは、変更ではなく質問から始めると安心です。必要なファイルは Claude Code が自分で読むので、中身を貼り付けなくてもかまいません。

```text
このコードベースの概要を教えてください。アーキテクチャ、主要なディレクトリ、各部分がどのようにつながっているかを含めてください
```

変更を頼むときは、**ファイル名、起きていること、どうなれば直ったと言えるか**を最初に書きます。公式ドキュメントによると、これだけで、あとから直してもらう手間をたいてい1回分減らせます。

| あいまいな頼み方 | 伝わる頼み方 |
| --- | --- |
| バグを修正してください | ユーザーが間違った認証情報を入力した後に空白の画面が表示されるログインバグを修正してください |
| このコードベースを改善する | auth.ts のログイン関数に入力検証を追加する |

どのファイルを読むか、どのコマンドを使うかまで指示する必要はありません。同僚に仕事を任せるつもりで、目的と事情を伝えれば、細かい進め方は Claude が決めます。

### ファイルや画像を渡す

見てほしいファイルが決まっているなら、入力欄に `@` と打って、続けてファイル名を入力します。説明するより、そのまま渡してしまいましょう。

エラーの画面やデザインの画像は、Claude Code のウィンドウにドラッグすれば渡せます。ターミナルでは、コピーした画像の貼り付けもできます。Mac は <kbd>Ctrl</kbd>+<kbd>V</kbd>、Windows は <kbd>Alt</kbd>+<kbd>V</kbd> です。

### 確かめ方も一緒に頼む

Claude は、作業が終わったように見えた時点で止まります。「変更したあとにテストを実行して、通るまで直して」のように確かめ方を書いておくと、結果を見ながら自分で直してくれます。終わったら、実行したコマンドとその結果も見せてもらいましょう。

## 変更は、確かめてから受け入れる {#check}

### いまの権限モードを見ておく

Claude がどこまで確認なしで進めるかは、**権限モード**で決まります。

| モード | 確認なしで進むこと | 向いている場面 |
| --- | --- | --- |
| Manual | フォルダ内のファイルを読むことなど | 大事な作業、慣れていないコード |
| Accept edits | 上に加えて、ファイルの編集と一部のファイル操作 | 変更をあとでまとめて見たいとき |
| Plan | 読んで調べて、計画を出すところまで | 変更の前に進め方を見たいとき |
| Auto | ほぼすべて。別のモデルが裏で安全性を確認する | 長い作業、確認の回数を減らしたいとき |

:::warning ターミナルは auto モードで始まります
Claude Code v2.1.283 以降では、設定を変えていなければ、ターミナルと VS Code の新しいセッションは auto モードで始まります。ファイルが変わる前に自分の目で確かめたいなら、Manual モードに切り替えてください。公式ドキュメントにも、auto モードは「安全性を保証するものではありません」と書かれています。
:::

ターミナルでは <kbd>Shift</kbd>+<kbd>Tab</kbd> を押すたびにモードが変わります。auto モードから1回押すと Manual になり、入力欄の下に `⏸ manual mode on` と出ます。最初から Manual で始めるなら、次のように起動します。

```bash
claude --permission-mode default
```

デスクトップアプリでは、入力欄の下のモードセレクタで選びます。選んだモードはフォルダごとに記憶されますが、設定によっては別のモードで始まることもあります。最初のメッセージを送る前に見ておきましょう。

### 承認するか、断るかを決める

Manual モードでは、ファイルの編集やコマンドの実行の前に確認が出ます（`ls` のような読み取りだけのコマンドは除きます）。よければ **Yes**、違うなら **No** です。

ターミナルで断るときは、理由も伝えられます。ほとんどの確認画面では、**No** に合わせて <kbd>Tab</kbd> を押すとコメント欄が開きます。理由を書いて <kbd>Enter</kbd> を押せば、Claude はそれを読んで作業を続けます。コメントなしで断ると、そこで作業が止まります。

### 差分で、変わった行だけを見る

差分は、どの行が増えてどの行が消えたかを並べた表示です。

デスクトップアプリでは、`+12 -1` のような行数の表示をクリックすると差分ビューが開きます。気になる行にカーソルを合わせて **+** を押せば、その行にコメントを書けます。コメントは <kbd>Enter</kbd> で追加し、最後に Mac は <kbd>Cmd</kbd>+<kbd>Enter</kbd>、Windows は <kbd>Ctrl</kbd>+<kbd>Enter</kbd> でまとめて送ってください。Claude がコメントを読んで直し、新しい差分を出してくれます。

ターミナルでは `/diff` と入力します。見られるのは、Claude の編集と、まだコミットしていないほかの変更です。

自分で読んでも自信が持てないときは、Claude にも見てもらえます。

```text
コミットしていない変更をレビューして、コミット前に危険そうな箇所があれば指摘してください
```

:::cta 変更の確かめ方を、画面で見たい人へ
Nipporia AI Academy の「Claude Code 入門」では、上手な頼み方（第15回）と、差分ビューでコメントして直してもらう方法（第10回）を、登録なしで無料で見られます。1本60〜90秒です。
:::

## 違っていたら、言い直すか元に戻す {#fix}

最初の結果が違っていても、一からやり直さなくて大丈夫です。どこが違うかを、続けて書きます。

```text
やりすぎです。src/forms/ のバリデーションロジックへの変更だけを残して、それ以外の編集は元に戻してください
```

作業の途中でも口をはさめます。

| やりたいこと | ターミナル | デスクトップアプリ |
| --- | --- | --- |
| すぐに止める | <kbd>Esc</kbd> | 停止ボタン、または <kbd>Esc</kbd> |
| 止めずに直しを伝える | 入力して <kbd>Enter</kbd> | 入力して <kbd>Enter</kbd> |

止めずに送った場合、Claude は実行中の操作が終わったところで読み、次の手順の前に調整します。

### `/rewind` で前の時点に戻す

ターミナルでは、`/rewind` と入力するか、入力欄が空のときに <kbd>Esc</kbd> を2回押すと、巻き戻しメニューが開きます。自分が送ったメッセージの一覧から戻りたい時点を選び、何を戻すかを決めます。

| おもな選択肢 | 戻るもの |
| --- | --- |
| **Restore code and conversation** | コードと会話の両方 |
| **Restore conversation** | 会話だけ。コードは今のまま |
| **Restore code** | ファイルの変更だけ。会話は残る |

:::warning 戻せないものもあります
巻き戻せるのは、Claude が編集ツールで変えたファイルです。コマンドだけが変更したファイルは、そのまま残ります。公式ドキュメントでも、長期の履歴には Git などのバージョン管理を使うよう案内しています。
:::

## 大きな作業は、計画を見てから進める {#plan}

いくつものファイルが変わりそうな作業では、先に計画を出してもらいます。これが **plan モード**です。Claude はファイルを読んで調べ、どう進めるかを提案してから、あなたの返事を待ちます。計画を承認するまで、Claude の編集ツールによる変更は通常は止められています。

```bash
claude --permission-mode plan
```

デスクトップアプリでは、モードセレクタで **Plan** を選びます。

ターミナルでは、計画ができると進め方を聞かれます。

- **Yes, and use auto mode**（承認して、auto モードで進める）
- **Yes, manually approve edits**（承認して、編集を1つずつ自分で確かめる）
- **No, keep planning**（plan モードのまま、変えてほしい点を伝える）

auto モードが使えないときは、1つ目が **Yes, auto-accept edits** という表示になります。

最初のうちは **Yes, manually approve edits** を選ぶと、計画どおりに進んでいるかを編集のたびに見られます。

何を作りたいかがまだ固まっていないなら、質問してもらう方法もあります。「まだ細かく決めていないので、仕様が書けるまで私に質問してください」と頼むと、Claude が選択肢つきで聞いてくれます。

## 会話を区切って、続きから再開する {#sessions}

関係のない作業に移るときは、`/clear` で新しい会話を始めます。古い会話を残したままにすると、そのあとのメッセージでも毎回トークンを使います。`/clear` をしても前の会話は保存されていて、あとで戻れます。

| やりたいこと | 入力するもの |
| --- | --- |
| 新しい会話を始める | `/clear` |
| このフォルダの最新の会話を続ける（ターミナルから） | `claude -c` |
| 一覧から選んで再開する（ターミナルから） | `claude -r` |
| Claude Code の中から別の会話に移る | `/resume` |
| 会話に名前を付ける | `/rename 名前` |

デスクトップアプリでは、サイドバーの **+ New** で新しい会話を始め、前の会話はサイドバーから選びます。

同じ説明を何度も書いていると気づいたら、`CLAUDE.md` というファイルに書いておきます。Claude は会話を始めるたびにこのファイルを読みます。`/init` と入力すると、フォルダの中身をもとに最初の版を作ってくれます。置き場所や書き方は、[CLAUDE.md とは？](/blog/claude-md/)にテンプレート付きでまとめました。

## よく使うキーとコマンド {#cheatsheet}

どれもターミナルで使うものです。

| 入力 | できること |
| --- | --- |
| `@` | ファイルを指定する |
| `/` | コマンドとスキルの一覧を出す |
| <kbd>Shift</kbd>+<kbd>Tab</kbd> | 権限モードを切り替える |
| <kbd>Esc</kbd> | Claude を止める |
| `/diff` | 変更を見る |
| `/rewind` | 前の時点に戻す |
| `/clear` | 新しい会話を始める |
| `/compact` | ここまでの会話を要約して、空きを作る |
| `/usage` | プランの使用量を見る |
| `/help` | 使えるコマンドを見る |

<kbd>Shift</kbd>+<kbd>Tab</kbd> での切り替えは、デスクトップアプリでは使えません。使用量の上限やプランの違いは、[Claude Code の料金はいくら？](/blog/claude-code-pricing/) で説明しています。

## 思ったとおりに動かないとき {#troubles}

| 困りごと | 試すこと |
| --- | --- |
| 頼んだものと違うものができる | ファイル名、起きていること、完了の形を書き足す。決まりごとは `CLAUDE.md` に書く |
| 「完了」と言うのに、終わっていない | テストの実行など、Claude が自分で確かめられる方法を渡す |
| 確認が多すぎる | Accept edits モードに切り替えて、変更は差分でまとめて見る |
| 最初に伝えたことを忘れる | 会話が長くなると自動で要約され、初めのほうの細かい指示は失われることがある。ずっと守ってほしいことは `CLAUDE.md` に書く |

同じ頼みごとを何度も書いているなら、手順を[スキル](/blog/claude-code-skills/)にしておくと、`/` のあとに名前を入力するだけで呼び出せます。

## まとめ

頼む、確かめる、直す、区切る。この4つができれば、Claude Code の毎日の作業は回せます。

最初の1回は、よく知っている小さなフォルダを Manual モードで開き、質問を1つしてから、小さな変更を1つ頼んでみてください。頼み方から計画の立て方までを動画で順番に見たい人には、[Claude Code 入門の講座](/claude-code/) があります。
