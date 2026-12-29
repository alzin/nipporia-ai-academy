---
title: Claude Code を Windows で使う｜WSL は必要？入れ方とエラーの直し方
description: Claude Code は Windows にそのまま入り、WSL は必須ではありません。PowerShell での入れ方、WSL 2 を選ぶ場面、「claude が認識されない」などのエラーの直し方をまとめました。
published: 2026-12-30
updated: 2026-12-30
factChecked: 2026-12-30
category: claude-code-basics
keyword: claude code windows
tags: [Claude Code, Windows, WSL, PowerShell, インストール]
image: cover.webp
imageAlt: 「Claude Code を Windows で使う WSL は必要？入れ方とエラーの直し方」という記事タイトルと、ノートパソコンから延びる道の両側に、オレンジと黄色の扉が開いているイラスト
author: editorial
draft: false
summary:
  - Claude Code は Windows 10（1809 以降）と Windows 11 にそのまま入ります。WSL も管理者権限も必要ありません。
  - PowerShell を開き、`irm https://claude.ai/install.ps1 | iex` を実行します。終わったら新しいウィンドウで `claude --version` を試してください。
  - WSL 2 を選ぶのは、Linux 用の道具を使うときと、コマンドのサンドボックス化を使いたいときです。
  - Git for Windows は任意です。入れなければ、Claude Code は PowerShell でコマンドを実行します。
  - 「claude が認識されない」と出たら、インストール先の `.local\bin` フォルダを PATH に追加します。
faq:
  - q: Claude Code を Windows で使うのに WSL は必要ですか？
    a: 必要ありません。PowerShell かコマンドプロンプトから、Windows にそのままインストールできます。WSL 2 が向いているのは、Linux 用の道具を使うプロジェクトや、コマンドをサンドボックスの中で動かしたい場合です。
  - q: Node.js は入れておく必要がありますか？
    a: 公式のインストールコマンド（`install.ps1`）で入れるなら、システム要件に Node.js は入っていません。Node.js 18 以上が必要なのは、npm でインストールする場合です。デスクトップアプリの Code タブも、Node.js なしで使えます。
  - q: 管理者として実行したほうがいいですか？
    a: Claude Code のインストールでは、管理者として実行する必要はありません。管理者の PowerShell を使うのは、WSL を `wsl --install` で入れるときです。
  - q: PowerShell とコマンドプロンプトは、どちらを使えばいいですか？
    a: どちらでも入ります。違うのは、実行するインストールコマンドだけです。行の先頭が `PS C:\` なら PowerShell、`PS` がなく `C:\` ならコマンドプロンプトなので、合うほうのコマンドを使ってください。
  - q: 32ビット版の Windows でも使えますか？
    a: 使えません。Claude Code には64ビットの OS が必要です。64ビットのパソコンで同じエラーが出るときは、`Windows PowerShell (x86)` を開いています。`(x86)` の付かないほうを開き直してください。
sources:
  - title: 高度なセットアップ（Windows でのセットアップ） - Claude Code Docs
    url: https://code.claude.com/docs/ja/setup
    publisher: Anthropic
  - title: インストールとログインのトラブルシューティング - Claude Code Docs
    url: https://code.claude.com/docs/ja/troubleshoot-install
    publisher: Anthropic
  - title: 新規ユーザー向けターミナルガイド - Claude Code Docs
    url: https://code.claude.com/docs/ja/terminal-guide
    publisher: Anthropic
  - title: ツールリファレンス - Claude Code Docs
    url: https://code.claude.com/docs/ja/tools-reference
    publisher: Anthropic
  - title: Bash サンドボックス化の概要 - Claude Code Docs
    url: https://code.claude.com/docs/ja/sandboxing
    publisher: Anthropic
  - title: トラブルシューティング - Claude Code Docs
    url: https://code.claude.com/docs/ja/troubleshooting
    publisher: Anthropic
  - title: デスクトップアプリを始める - Claude Code Docs
    url: https://code.claude.com/docs/ja/desktop-quickstart
    publisher: Anthropic
  - title: WSL での Claude Code Desktop - Claude Code Docs
    url: https://code.claude.com/docs/ja/desktop-wsl
    publisher: Anthropic
  - title: ターミナルの設定 - Claude Code Docs
    url: https://code.claude.com/docs/ja/terminal-config
    publisher: Anthropic
  - title: インタラクティブモード - Claude Code Docs
    url: https://code.claude.com/docs/ja/interactive-mode
    publisher: Anthropic
  - title: .claude ディレクトリを探索する - Claude Code Docs
    url: https://code.claude.com/docs/ja/claude-directory
    publisher: Anthropic
  - title: WSL のインストール - Microsoft Learn
    url: https://learn.microsoft.com/ja-jp/windows/wsl/install
    publisher: Microsoft
---

「先に WSL を入れる」と書いてあるページもあれば、「PowerShell に1行貼るだけ」と書いてあるページもあります。Windows で Claude Code を始めるとき、最初に迷うのがここです。

**Windows のフォルダで作業するなら、PowerShell の1行で足ります。** Claude Code は Windows にそのまま入り、WSL は必須ではありません。この記事では、自分に合う入れ方を選び、`claude` が起動するところまで進めます。エラーが出たときの直し方も、表示される文ごとに並べました。内容は2026年12月30日に、Anthropic と Microsoft の公式ドキュメントで確かめています。

## 自分に合うのは、Windows・WSL 2・デスクトップアプリのどれか {#choose}

![入れ方の選び方の図。ターミナルを使いたくない人はデスクトップアプリ。Windows のフォルダで作業する人は Windows にそのまま入れる。Linux の道具やサンドボックスを使いたい人は WSL 2 に入れる](choose.webp "やりたいことから選ぶ、Windows での入れ方")

WSL は、Windows の中で Linux を動かす Microsoft の仕組みです。公式ドキュメントの使い分けを表にしました。

| 入れ方 | サンドボックス化 | 向いている場面 |
| --- | --- | --- |
| Windows にそのまま入れる | 使えない | Windows のプロジェクトと道具を使う |
| WSL 2 に入れる | 使える | Linux の道具を使う、サンドボックスでコマンドを動かす |
| WSL 1 に入れる | 使えない | WSL 2 が使えない |

**サンドボックス化**は、Claude が実行するコマンドの書き込み先や接続先を、OS の機能で制限する設定です。間違ったフォルダのファイルを消してしまうようなミスを食い止めるために使うもので、初期状態ではオフになっています。いま使う予定がなければ、Windows にそのまま入れて始めましょう。

## Windows にそのまま入れる {#native}

用意するものは3つです。

- 64ビット版の Windows 10（1809 以降）か Windows 11
- 4GB 以上のメモリ
- Claude の有料プラン（Pro、Max、Ultra、Team、Enterprise のどれか）か、Claude Console のアカウント

無料プランには Claude Code が含まれていません。プランの選び方は [Claude Code の料金](/blog/claude-code-pricing/)で説明しています。

### PowerShell を開く

<kbd>Win</kbd>+<kbd>X</kbd> を押し、メニューから **Windows PowerShell**（または **Terminal**）を選びます。管理者として開く必要はありません。

行の先頭が `PS C:\Users\YourName>` になっていれば PowerShell です。`PS` がなければコマンドプロンプト（CMD）なので、次の手順で使うコマンドが変わります。

### インストールコマンドを貼り付ける

コピーした行を <kbd>Ctrl</kbd>+<kbd>V</kbd> か右クリックで貼り付けて、<kbd>Enter</kbd> を押します。

```powershell title="PowerShell の場合"
irm https://claude.ai/install.ps1 | iex
```

```bat title="コマンドプロンプト（CMD）の場合"
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

ダウンロード中は何も表示されません。止まったように見えても、ウィンドウを閉じずに待ってください。`Claude Code successfully installed!` と出たら完了です。

### 新しいウィンドウで確かめる

PowerShell を開き直して、バージョンを表示します。

```powershell
claude --version
```

`2.1.211 (Claude Code)` のような番号が出れば、正しく入っています。あとは作業するフォルダに移動して `claude` と打つだけです。

```powershell
cd C:\path\to\your\project
claude
```

初回はブラウザが開き、Claude アカウントでのログインを求められます。ログインしたあとの頼み方は、[Claude Code の使い方](/blog/claude-code-how-to-use/)に続きがあります。

:::note WinGet で入れることもできます
`winget install Anthropic.ClaudeCode` でも入ります。ただし、上の方法と違って初期設定では自動で更新されません。ときどき `winget upgrade Anthropic.ClaudeCode` を実行してください。
:::

## Git for Windows は、なくても動く {#git}

[Git for Windows](https://git-scm.com/downloads/win) がなくても、Claude Code は動きます。違いは、Claude がコマンドを動かすときの道具です。

| | 入れない場合 | 入れた場合 |
| --- | --- | --- |
| Claude がコマンドの実行に使うもの | PowerShell | PowerShell と Git Bash |
| Bash ツールと Monitor ツール | 使えない | 使える |

「入れた場合」の列は、claude.ai か Console のアカウントで使う場合の初期設定です。公式ドキュメントは、Bash ツールが使えるように Git for Windows を入れることをすすめています。インストーラーの画面は、初期設定のまま **Next** で進めてかまいません。

入れたのに Claude Code が Git Bash を見つけられないときは、`%USERPROFILE%\.claude` フォルダの `settings.json` に場所を書きます。

```json title="settings.json"
{
  "env": {
    "CLAUDE_CODE_GIT_BASH_PATH": "C:\\Program Files\\Git\\bin\\bash.exe"
  }
}
```

指定するのは `bash.exe` です。同じ Git に入っている `git-bash.exe` を書いても無視されます。Git を別の場所に入れた人は、PowerShell で `where.exe git` を実行して場所を調べ、同じ Git のフォルダにある `bin\bash.exe` を指定してください。

## WSL 2 に入れる {#wsl}

Linux の道具を使う人向けの手順です。`wsl --install` は、Windows 10 のバージョン 2004 以降か Windows 11 で使えます。

1. PowerShell を右クリックし、**管理者として実行**で開きます。
2. 次のコマンドを実行して、パソコンを再起動します。初期設定では Ubuntu が入ります。

   ```powershell title="管理者の PowerShell"
   wsl --install
   ```

3. Ubuntu を開き、Linux 用のユーザー名とパスワードを作ります。
4. **Ubuntu のターミナルの中で**、Linux 用のコマンドを実行します。

   ```bash title="WSL（Ubuntu）のターミナル"
   curl -fsSL https://claude.ai/install.sh | bash
   ```

5. 新しい Ubuntu のターミナルで `claude --version` を試し、`claude` で起動します。

間違えやすいのは4番です。WSL で使う Claude Code は、PowerShell やコマンドプロンプトからではなく、WSL のターミナルで入れて起動します。WSL に入れる場合、Git for Windows は要りません。

:::tip プロジェクトも Linux 側に置く
WSL で使うなら、プロジェクトは `/home/` の下に置きます。`/mnt/c/`（Windows 側）に置いたままだとファイルの読み取りが遅くなり、検索で見つかる件数が減ることがあります。ファイルを Windows 側から動かせないなら、Windows に直接入れるほうが向いています。
:::

すでに WSL を使っている人は、PowerShell で `wsl -l -v` を実行してください。1 と 2 のどちらで動いているかがわかります。1 なら、`wsl --set-version Ubuntu 2` で WSL 2 に変えられます（`Ubuntu` は自分の環境の名前に置き換えます）。

## ターミナルを使いたくないなら、デスクトップアプリ {#desktop}

Windows 版の Claude デスクトップアプリには、Claude Code が最初から入っています。[公式のデスクトップアプリのページ](https://code.claude.com/docs/ja/desktop-quickstart)からインストールしてサインインし、**Code** タブを開けば使えます。Node.js も、ここまでに出てきたコマンドも要りません。有料プランが必要なのは同じです。

WSL 2 の中のフォルダを、アプリから開くこともできます。WSL 1 には対応していません。

:::cta 最初の操作を、画面で見ておきたい人へ
Nipporia AI Academy の「Claude Code 入門」第4回「はじめてのセッションを始めよう」は、登録なしで無料で見られます。1分30秒の動画です。
:::

## エラーが出たら、表示された文で探す {#errors}

表の英文は、公式ドキュメントに載っているエラーの一部です。Windows の表示言語で文が変わるものもあるので、コマンド名や記号を手がかりに照らし合わせてください。

| 表示に含まれる文 | 原因と直し方 |
| --- | --- |
| `'claude'` `is not recognized` | インストール先が PATH にありません。[PATH に追加します](#path) |
| `'irm'` `is not recognized` | コマンドプロンプトで PowerShell 用のコマンドを実行しています。PowerShell を開くか、CMD 用のコマンドを使います |
| `The token '&&'` `is not a valid statement separator` | PowerShell で CMD 用のコマンドを実行しています。PowerShell 用に変えます |
| `A parameter cannot be found` `that matches parameter name 'fsSL'` | Mac・Linux 用のコマンドを PowerShell で実行しています。PowerShell 用に変えます |
| `running scripts is disabled` `on this system` | npm で入れたときのスクリプトが止められています。[npm を使わずに入れ直します](#scripts) |
| `Could not create` `SSL/TLS secure channel` | 古い Windows 10 で起きやすいエラーです。[TLS 1.2 を有効にします](#tls) |
| `The process` `cannot access the file` | 前のインストールが動いているか、ウイルス対策ソフトが検査中です。[ダウンロード用フォルダを消してやり直します](#locked) |
| `Claude Code does not support` `32-bit Windows` | `(x86)` の付いた PowerShell を開いています。付いていないほうで実行します |
| HTML のタグが混ざった長い文 | スクリプトの代わりにウェブページが返ってきています。数分待ってやり直すか、WinGet で入れます |

### 「claude が認識されない」とき {#path}

Windows のインストーラーは、`claude.exe` を `%USERPROFILE%\.local\bin` に置きます。このフォルダが PATH（コマンドを探す場所の一覧）に入っていないと、インストールに成功していても `claude` は見つかりません。インストーラーは `Setup notes:` の下に追加の方法を表示するだけで、PATH は書き換えません。

まず、ファイルがあるかを確かめます。

```powershell title="PowerShell"
Test-Path "$env:USERPROFILE\.local\bin\claude.exe"
```

`False` なら、インストールからやり直してください（WinGet や npm で入れた人は、置かれる場所が違うので `False` になります）。`True` なら、次の2行で PATH に追加します。

```powershell title="PowerShell"
$currentPath = [Environment]::GetEnvironmentVariable('PATH', 'User')
[Environment]::SetEnvironmentVariable('PATH', ("$currentPath;$env:USERPROFILE\.local\bin" -replace ';+', ';').TrimStart(';'), 'User')
```

PowerShell を閉じて開き直し、`claude --version` を試します。VS Code などのエディターの中でターミナルを使っている場合は、エディターごと終了して開き直してください。

更新の直後から出るようになったときは、原因が違うことがあります。`.local\bin` に `claude.exe` がなく、`claude.exe.old.` で始まるファイルだけが残っていたら、次のコマンドでバックアップを元の名前に戻します。

```powershell title="PowerShell"
Get-ChildItem "$env:USERPROFILE\.local\bin\claude.exe.old.*" | Sort-Object Name | Select-Object -Last 1 | Rename-Item -NewName claude.exe
```

バックアップもないときは、インストールコマンドをもう一度実行してください。

### 「スクリプトの実行が無効」と出るとき {#scripts}

このエラーは、npm で入れた場合に出ます。PowerShell の実行ポリシーが、npm の作る `.ps1` ファイルを止めているためです。`irm https://claude.ai/install.ps1 | iex` で入れる方法には影響しないので、こちらで入れ直せます。前に npm で入れたものは、2つが混ざらないように消しておきましょう。

```powershell title="PowerShell"
npm.cmd uninstall -g @anthropic-ai/claude-code
```

npm のまま使いたい人は、`claude` の代わりに `claude.cmd` と打てば起動できます。

### SSL/TLS のエラーが出るとき {#tls}

次の2行を、同じウィンドウで続けて実行します。

```powershell title="PowerShell"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
irm https://claude.ai/install.ps1 | iex
```

会社のネットワークで証明書のエラーが続くときは、通信を検査するプロキシが原因のことがあります。IT の担当者に、プロキシの証明書が Windows に入っているかを確認してもらってください。

### 「ファイルにアクセスできない」と出るとき {#locked}

インストール中のほかの PowerShell を閉じ、ウイルス対策ソフトの検査が終わるのを待ちます。そのあと、途中までのダウンロードを消してやり直します。

```powershell title="PowerShell"
Remove-Item -Recurse -Force "$env:USERPROFILE\.claude\downloads"
irm https://claude.ai/install.ps1 | iex
```

### それ以外の困りごと

| 困っていること | 対処 |
| --- | --- |
| `claude` と打つとデスクトップアプリが開く | 古い版のデスクトップアプリが原因です。アプリを最新版に更新します |
| WSL で `Exec format error` と出る | WSL 1 で起きる既知の問題です。公式ドキュメントは [WSL 2 に変える](#wsl)方法を最初に挙げています |
| WSL でログイン用のブラウザが開かない | ログイン画面で <kbd>c</kbd> を押すと URL をコピーできます。Windows のブラウザで開いてサインインし、出てきたコードをターミナルに貼り付けます |
| 原因がわからない | `claude doctor` を実行します。インストールと設定の状態を調べて、修正案を出してくれます |

## Windows ならではの、キーと文字コード {#tips}

ターミナルの操作で、Windows だけ違うところがあります。

| やりたいこと | キー |
| --- | --- |
| コピーした画像を貼り付ける | <kbd>Alt</kbd>+<kbd>V</kbd> |
| 送信せずに改行する | <kbd>Ctrl</kbd>+<kbd>J</kbd>（Windows Terminal 1.25 以降は <kbd>Shift</kbd>+<kbd>Enter</kbd> も使える） |
| 権限モードを切り替える | <kbd>Shift</kbd>+<kbd>Tab</kbd>（効かない環境では <kbd>Alt</kbd>+<kbd>M</kbd>） |

日本語のファイルでは、文字コードにも気をつけてください。Claude Code の編集ツールは、**Shift-JIS で保存された日本語のファイルを変更しません**。断られた Claude には、文字コードを保てるコマンドで直すか、UTF-8 に変換してよいかをあなたに確認するよう指示が出ます。

ただし、Claude が元のファイルを消して作り直すこともあり、そのときの文字コードは UTF-8 です。Shift-JIS のまま残したいファイルなら、頼むときにそう書いておきましょう。

```text title="頼み方の例"
data.csv は Shift-JIS です。文字コードを変えずに、2行目の日付を直してください
```

## まずは PowerShell の1行から

いま PowerShell を開けるなら、`irm https://claude.ai/install.ps1 | iex` を貼り付けて、新しいウィンドウで `claude --version` を試してください。番号が出れば準備は終わりです。WSL は、Linux の道具が必要になったときに足せます。

Mac の手順や最初の頼みごとの例は [Claude Code の始め方](/blog/claude-code-getting-started/)に、続けて覚えたい人のための動画は [Claude Code 入門の講座](/claude-code/)にあります。
