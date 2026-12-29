---
title: Claude Code の始め方｜インストールから最初の依頼まで【Windows・Mac】
description: Claude Code を使い始めるまでの手順を、公式ドキュメントに沿って順番にまとめました。必要なプラン、Windows と Mac のインストール方法、うまくいかないときの確かめ方、最初のお願いのしかたまで。
published: 2026-12-20
updated: 2026-12-20
factChecked: 2026-12-20
category: claude-code-basics
keyword: claude code 始め方
tags: [Claude Code, インストール, 初心者, Windows, Mac]
image: cover.webp
imageAlt: 「Claude Code の始め方 インストールから最初の依頼まで【Windows・Mac】」という記事タイトルと、画面を開いたノートパソコンと光るきらめきを描いたイラスト
summary:
  - Claude Code を使うには、Claude の有料プラン（Pro・Max・Ultra・Team・Enterprise）か Claude Console のアカウントが必要です。無料プランでは使えません。
  - ターミナルが苦手なら、デスクトップアプリから始めるのがいちばん簡単です。Claude アプリを入れて、**Code** タブを開くだけで使えます。
  - ターミナルで使う場合は、Mac は `curl -fsSL https://claude.ai/install.sh | bash`、Windows の PowerShell は `irm https://claude.ai/install.ps1 | iex` の1行で入ります。
  - 入ったかどうかは `claude --version` で確かめます。おかしいときは `claude doctor` が原因を教えてくれます。
  - 最初は「このプロジェクトは何をするもの？」のような質問から始めると、Claude Code の動き方がつかめます。
faq:
  - q: Claude Code は無料で使えますか？
    a: 使えません。公式ドキュメントには、無料の claude.ai プランには Claude Code のアクセスが含まれていないと書かれています。Pro、Max、Ultra、Team、Enterprise のいずれかのプランか、前払いクレジットで使う Claude Console のアカウントが必要です。
  - q: Windows でも使えますか？
    a: 使えます。Windows 10 1809 以降か Windows Server 2019 以降が対象です。PowerShell なら `irm https://claude.ai/install.ps1 | iex` でインストールでき、管理者として実行する必要はありません。WSL の中に入れて使うこともできます。
  - q: インストールしたのに「claude が見つからない」と出ます。
    a: インストール先のフォルダが、まだ PATH に入っていないのが原因です。まず新しいターミナルを開き直して `claude --version` を試してください。それでも出るときは、公式ドキュメントの「PATH を修正する」の手順を見てください。
  - q: 日本語でお願いしても大丈夫ですか？
    a: 大丈夫です。公式のクイックスタート（日本語版）でも、日本語で書いた依頼の例が紹介されています。
  - q: ターミナルを使ったことがなくても始められますか？
    a: 始められます。デスクトップアプリなら、ターミナルを開かずに Claude Code を使えます。ターミナルで使いたい場合も、公式ドキュメントにターミナルの開き方から説明したガイドがあります。
sources:
  - title: クイックスタート - Claude Code Docs
    url: https://code.claude.com/docs/ja/quickstart
    publisher: Anthropic
  - title: 高度なセットアップ（システム要件・インストール・アンインストール） - Claude Code Docs
    url: https://code.claude.com/docs/ja/setup
    publisher: Anthropic
  - title: デスクトップアプリ - Claude Code Docs
    url: https://code.claude.com/docs/ja/desktop
    publisher: Anthropic
  - title: インストールとログインのトラブルシューティング - Claude Code Docs
    url: https://code.claude.com/docs/ja/troubleshoot-install
    publisher: Anthropic
---

Claude Code は、Anthropic が作っている AI のコーディング道具です。やりたいことを言葉で伝えると、Claude がプロジェクトのファイルを読んで、コードを書いたり直したりしてくれます。

この記事では、Claude Code を**はじめて使う人が、最初のお願いをするところまで**を順番に説明します。書いてある手順やコマンドは、2026年12月20日の時点で Anthropic の公式ドキュメントと照らし合わせています。

## 始める前に用意するもの

### Claude の有料プランかアカウント

Claude Code を使うには、次のどれかが必要です。

| 使えるもの | どんな人向けか |
| --- | --- |
| Claude の Pro・Max・Ultra プラン | 個人で使う人。公式ドキュメントでもおすすめされている方法です |
| Claude の Team・Enterprise プラン | 会社やチームで契約している人 |
| Claude Console のアカウント | 前払いのクレジットで、API として使いたい人 |
| Amazon Bedrock・Google Cloud・Microsoft Foundry | 会社がこれらのクラウド経由で Claude を使っている場合 |

:::warning 無料プランでは使えません
公式ドキュメントには「無料の claude.ai プランには Claude Code アクセスは含まれていません」と書かれています。Claude のアプリにログインできても、無料プランのままでは Claude Code は使えないので気をつけてください。無料で試せる条件は、[Claude Code は無料で使える？](/blog/claude-code-free/) にまとめています。
:::

プランごとの料金や違いは、[Claude Code の料金はいくら？](/blog/claude-code-pricing/) にまとめました。料金は変わることがあるので、契約する前に [Claude の料金ページ](https://claude.com/pricing) で最新の金額を確かめてください。

### パソコンの条件

公式ドキュメントに書かれている動作環境は次のとおりです。

| 項目 | 条件 |
| --- | --- |
| Mac | macOS 13.0 以降 |
| Windows | Windows 10 1809 以降、または Windows Server 2019 以降 |
| Linux | Ubuntu 20.04 以降、Debian 10 以降、Alpine Linux 3.19 以降 |
| メモリ | 4GB 以上 |
| プロセッサ | x64 または ARM64 |
| ネット | インターネットへの接続が必要 |
| 地域 | Anthropic がサービスを提供している国 |

## どこで使うかを決める

Claude Code は、ターミナル（黒い画面）だけの道具ではありません。同じ Claude Code を、いくつかの場所から使えます。

| 使う場所 | 向いている人 |
| --- | --- |
| デスクトップアプリ（Claude アプリの Code タブ） | ターミナルに慣れていない人。画面を見ながら操作したい人 |
| ターミナル（CLI） | コマンドに慣れている人 |
| VS Code・JetBrains | ふだんエディタでコードを書いている人 |
| Web（claude.ai/code） | パソコンに何も入れずに試したい人 |

迷ったら、**ターミナルが苦手ならデスクトップアプリ、慣れているならターミナル**で始めるのがおすすめです。このあと両方の手順を説明します。

## デスクトップアプリで始める（いちばん簡単）

1. 公式ドキュメントのダウンロードリンクから、Claude のデスクトップアプリを入れます。Mac 版は Intel と Apple シリコンのどちらでも動く1つのファイル、Windows 版は x64 と Windows 11 の ARM64 に対応しています。Linux 版はベータ版です。
2. アプリを開いて、Claude のアカウントでサインインします。
3. **Code** タブをクリックします。
4. 入力欄の下で、作業するフォルダ、使うモデル、権限モード（Claude がどこまで確認なしで作業してよいか）を選びます。
5. やりたいことを入力して、Enter キーを押します。

これで最初のセッションが始まります。選んだ権限モードによっては、Claude がファイルを変える前に確認を求めてきます。中身を確かめてから受け入れれば大丈夫です。

:::cta 画面を見ながら進めたい人へ
Nipporia AI Academy の「Claude Code 入門」では、デスクトップアプリの準備から最初のお願い、変更の確かめ方までを、1本60〜90秒の動画で順番に見られます。20回のうち6回は登録しなくても無料です。
:::

## ターミナルにインストールする

ターミナルで使う場合は、公式のインストールコマンドを1行貼り付けて実行します。おすすめは「ネイティブインストール」という方法で、入れたあとも自動で最新版に更新されます。

### Mac・Linux・WSL の場合

ターミナルを開いて、次のコマンドを実行します。

```bash title="Mac・Linux・WSL"
curl -fsSL https://claude.ai/install.sh | bash
```

### Windows の場合

Windows では、使っているのが PowerShell か CMD（コマンドプロンプト）かで、コマンドが変わります。見分け方は、行の頭の表示です。

- `PS C:\` と出ていれば **PowerShell**
- `PS` がなく `C:\` だけなら **CMD**

PowerShell の場合はこちらです。

```powershell title="Windows（PowerShell）"
irm https://claude.ai/install.ps1 | iex
```

CMD の場合はこちらです。

```bat title="Windows（CMD）"
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

管理者として実行する必要はありません。WSL との選び方や、Windows で出るエラーごとの直し方は、[Claude Code を Windows で使う](/blog/claude-code-windows/)にまとめました。

:::tip コマンドを間違えたときのエラー
`The token '&&' is not a valid statement separator` と出たら、CMD 用のコマンドを PowerShell で実行しています。`'irm' is not recognized as an internal or external command` と出たら、その逆です。もう片方のコマンドを試してください。
:::

:::note Windows では Git for Windows も入れておくと安心です
公式ドキュメントでは、Windows で使うときに [Git for Windows](https://git-scm.com/downloads/win) を入れることがすすめられています。入っていると、Claude Code はコマンドの実行に Git Bash を使います。入っていない場合は、代わりに PowerShell を使って動きます。
:::

### Homebrew や WinGet で入れる方法

ふだんパッケージ管理の道具を使っている人は、こちらでも入れられます。

```bash title="Homebrew（Mac）"
brew install --cask claude-code
```

```powershell title="WinGet（Windows）"
winget install Anthropic.ClaudeCode
```

この2つは**自動で更新されません**。ときどき `brew upgrade claude-code` や `winget upgrade Anthropic.ClaudeCode` を実行して、最新版にしておきましょう。

## ちゃんと入ったか確かめる

インストールが終わったら、**新しいターミナルを開き直して**、次のコマンドを実行します。

```bash
claude --version
```

`2.1.211 (Claude Code)` のように、番号のあとに `(Claude Code)` と出れば成功です（番号はその時の最新版によって変わります）。

インストールのコマンドは、ダウンロード中に進み具合を表示しません。止まって見えても、終わるまで少し待ってください。

### うまくいかないとき

| 出てきた表示 | 考えられる原因と対処 |
| --- | --- |
| `claude` が見つからない、認識されない | インストール先がまだ PATH に入っていません。ターミナルを開き直しても直らなければ、公式の「PATH を修正する」の手順を見てください |
| `syntax error near unexpected token '<'` や `403` | ダウンロードがうまくいっていません。公式のトラブルシューティングで、エラーごとの直し方を確かめてください |
| どこが悪いのかわからない | `claude doctor` を実行すると、インストールと設定の状態を読み取るだけで診断して、直し方の案も出してくれます |

```bash
claude doctor
```

## 最初のセッションを始める

作業したいフォルダに移動して、`claude` と入力します。

```bash
cd /path/to/your/project
claude
```

`/path/to/your/project` の部分は、自分のフォルダの場所に置き換えてください。

初めて起動したときは、ログインを求められます。表示に従ってブラウザで認証すれば、次からはログイン情報が保存されています。あとでアカウントを切り替えたいときは、Claude Code の中で `/login` と入力します。

## 最初のお願いをしてみる

いきなり大きな作業を頼むより、まずは**質問**から始めるのがおすすめです。Claude Code は、必要なファイルを自分で読んで答えてくれます。自分でファイルの中身を貼り付ける必要はありません。

```text
このプロジェクトは何をするもの？
```

```text
フォルダの構成を説明して
```

慣れてきたら、小さな変更を頼んでみましょう。

```text
メインのファイルに hello world を表示する関数を追加して
```

Claude Code はファイルを探して、変更の中身を見せてくれます。変更してよいか聞かれたら、中身を確かめてから **Yes** を選びます。

:::tip 頼み方のコツ
「バグを直して」よりも、「間違ったパスワードを入れたあとに画面が真っ白になるログインのバグを直して」のように、**何が起きていて、どうなってほしいか**まで書くほうが、思ったとおりの結果になりやすくなります。大きな作業は、1、2、3と手順に分けて頼むのも効果的です。
:::

### 覚えておくと便利なコマンド

ターミナルから起動するときのコマンドです。

| コマンド | できること |
| --- | --- |
| `claude` | 対話しながら作業を始める |
| `claude "タスク"` | 最初のお願いを付けて始める |
| `claude -p "質問"` | 1回だけ答えてもらって終わる |
| `claude -c` | このフォルダで最後にした会話の続きをする |
| `claude -r` | 前の会話を選んで再開する |

Claude Code を起動したあと、中で使うコマンドです。

| コマンド | できること |
| --- | --- |
| `/help` | 使えるコマンドの一覧を出す |
| `/clear` | 新しい会話を始める（前の会話は `/resume` で戻れる） |
| `/resume` | 前の会話を再開する |
| `/exit` または <kbd>Ctrl</kbd>+<kbd>D</kbd> を2回 | Claude Code を終わる |

<kbd>Shift</kbd>+<kbd>Tab</kbd> を押すと、権限モード（Claude が確認なしでできることの範囲）を切り替えられます。慣れるまでは、ファイルを変える前に確認を求めてくれるモードで使うと安心です。

## 更新とアンインストール

ネイティブインストールで入れた場合は、バックグラウンドで自動的に更新されます。すぐに最新版にしたいときは、次のコマンドを実行します。

```bash
claude update
```

使わなくなったときは、入れた方法に合わせて削除します。ネイティブインストールの場合は次のとおりです。

```bash title="Mac・Linux・WSL"
rm -f ~/.local/bin/claude
rm -rf ~/.local/share/claude
```

```powershell title="Windows（PowerShell）"
Remove-Item -Path "$env:USERPROFILE\.local\bin\claude.exe" -Force
Remove-Item -Path "$env:USERPROFILE\.local\share\claude" -Recurse -Force
```

:::danger 設定ファイルまで消すときは注意
`~/.claude` フォルダなどの設定ファイルも消すと、設定、許可したツール、MCP サーバーの設定、会話の履歴がすべてなくなります。必要なものが残っていないか確かめてから消してください。
:::

## まとめ

- Claude Code は有料プラン（または Console アカウント）で使えます。無料プランでは使えません。
- ターミナルが苦手なら、デスクトップアプリの **Code** タブから始めるのが簡単です。
- ターミナルなら、公式のコマンドを1行貼り付けるだけで入ります。確かめるのは `claude --version`、困ったら `claude doctor`。
- 最初は質問から。慣れたら小さな変更を頼んで、変更の中身を確かめてから受け入れましょう。

次は、頼み方や結果の確かめ方を身につけると、Claude Code をぐっと安心して使えるようになります。続きは [Claude Code の使い方](/blog/claude-code-how-to-use/) にまとめました。[Claude Code 入門の講座](/claude-code/) では、そのあたりを短い動画で順番に見られます。
