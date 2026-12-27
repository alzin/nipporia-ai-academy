---
title: Claude Code は無料で使える？無料プランでできることと、お金をかけない試し方
description: Claude Code は Claude の無料プランでは使えません。無料で試せるのは、7日間のゲストパスをもらった人などに限られます。無料プランでできること、無料で学べる講座、いちばん安い始め方を公式情報でまとめました。
published: 2026-12-25
updated: 2026-12-25
factChecked: 2026-12-25
category: claude-code-basics
keyword: claude code 無料
tags: [Claude Code, 無料, ゲストパス, 料金, 初心者]
image: cover.webp
imageAlt: 「Claude Code は無料で使える？ 無料プランでできることと、お金をかけない試し方」という記事タイトルと、ノートパソコン、南京錠、黄色いチケット、開いた本を描いたイラスト
author: editorial
draft: false
summary:
  - Claude Code は、Claude の無料プラン（Free）では使えません。使うには Pro・Max・Ultra・Team・Enterprise のどれかか、Claude Console のアカウントが必要です。
  - 無料で試せるのは、契約者から「ゲストパス」をもらった人です。標準の内容は Pro プランの7日間無料トライアルで、解約しないと有料の契約に切り替わります。
  - Claude API にも無料枠はありません。新しいアカウントに無料クレジットは付かず、クレジットの購入は最低5ドルからです。
  - 無料プランでも、チャット、Web 検索、ファイルの作成、アーティファクトの作成はできます。
  - Anthropic の Claude Academy には、Claude Code の無料コースがあります。Nipporia AI Academy の講座も、約3割の回は登録なしで見られます。
faq:
  - q: Claude の無料プランで Claude Code は使えますか？
    a: 使えません。公式ドキュメントには「無料の claude.ai プランには Claude Code アクセスは含まれていません」と書かれています。料金ページの比較表でも、Free プランの Claude Code は「No」です。
  - q: Claude Code に無料体験はありますか？
    a: 契約者が配る「ゲストパス」があります。標準の内容は Pro プランの7日間無料トライアルです。使えるのは、Claude の有料契約も無料トライアルも一度も使ったことがない人だけで、有効な支払い方法の登録が必要です。
  - q: ゲストパスを使うと、あとで料金がかかりますか？
    a: トライアル中はプランの料金はかかりません。ただし、終わる前に解約しないと、自動で有料の契約に切り替わり、その時点の通常料金が請求されます。続けないなら、最終日になる前に Settings > Billing から解約してください。
  - q: Claude API の無料クレジットで Claude Code を使えますか？
    a: 新しいアカウントに無料クレジットは付きません。Claude API には無料枠も、自分で申し込めるトライアルもないと公式ドキュメントに書かれています。使うには、Claude Console で5ドル以上のクレジットを買います。
  - q: ほかの会社の無料モデルにつなげば、Claude Code を無料で使えますか？
    a: Anthropic はサポートしていません。公式ドキュメントには、ゲートウェイを通して Claude Code を Claude 以外のモデルにつなぐことはサポートしていないと書かれています。
sources:
  - title: 高度なセットアップ（認証） - Claude Code Docs
    url: https://code.claude.com/docs/ja/setup
    publisher: Anthropic
  - title: 認証 - Claude Code Docs
    url: https://code.claude.com/docs/ja/authentication
    publisher: Anthropic
  - title: コストを効果的に管理する - Claude Code Docs
    url: https://code.claude.com/docs/ja/costs
    publisher: Anthropic
  - title: コマンド - Claude Code Docs
    url: https://code.claude.com/docs/ja/commands
    publisher: Anthropic
  - title: その他の LLM ゲートウェイ - Claude Code Docs
    url: https://code.claude.com/docs/ja/llm-gateway
    publisher: Anthropic
  - title: Claude Code の概要 - Claude Code Docs
    url: https://code.claude.com/docs/ja/overview
    publisher: Anthropic
  - title: Plans & pricing - Claude
    url: https://claude.com/pricing
    publisher: Anthropic
  - title: 料金（無料ティアやトライアル） - Claude Platform Docs
    url: https://platform.claude.com/docs/ja/about-claude/pricing
    publisher: Anthropic
  - title: Guest Pass Terms - Anthropic
    url: https://www.anthropic.com/legal/guest-pass-terms
    publisher: Anthropic
  - title: Claude Subscription Offers Terms and Conditions - Anthropic
    url: https://www.anthropic.com/legal/promotion-terms
    publisher: Anthropic
  - title: Claude for Open Source - Claude
    url: https://claude.com/contact-sales/claude-for-oss
    publisher: Anthropic
  - title: What are artifacts and how do I use them? - Claude Help Center
    url: https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them
    publisher: Anthropic
  - title: Cancel your Pro, Max, or Ultra subscription - Claude Help Center
    url: https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription
    publisher: Anthropic
  - title: Use Claude Code with your Team or Enterprise plan - Claude Help Center
    url: https://support.claude.com/en/articles/11845131
    publisher: Anthropic
  - title: Claude Code 101 - Claude Academy
    url: https://academy.claude.com/courses/claude-code-101
    publisher: Anthropic
---

お金を払う前に、Claude Code を一度さわってみたい。そう思って調べると、「無料で使える」と書いたページも「使えない」と書いたページも出てきます。

答えは、**Claude の無料プランでは使えない**、です。無料で試せる道もありますが、使える人が決まっています。この記事では、その条件と、無料プランのままでできることを、Anthropic の公式ページで確かめながら整理しました。

## Claude Code は無料プランでは使えない {#not-free}

公式ドキュメントには、「無料の claude.ai プランには Claude Code アクセスは含まれていません」と書かれています。使うには、Pro・Max・Ultra・Team・Enterprise のどれかの契約か、Claude Console のアカウントが必要です。

では、「無料で使える」と言われている方法はどうなのか。公式の情報と照らし合わせると、こうなります。

| 方法 | 無料で使える？ | 条件 |
| --- | --- | --- |
| Claude の無料プラン | 使えない | 料金ページの比較表で Claude Code は「No」 |
| ゲストパス | 7日間だけ使える | 契約者からの招待が必要。有料契約も無料トライアルも初めての人だけ |
| Claude API の無料クレジット | ない | クレジットの購入は最低5ドルから |
| 会社の Team プラン | 自分で契約しなくても使える | 会社の管理者に招待してもらう |
| Claude for Open Source | 6か月使える | オープンソースの開発者向け。申し込みが必要 |

自分がどれに当てはまるかは、次の図で確かめられます。

![Claude Code を無料で試せるかを確かめる流れ図。会社の Team プランに席がある人はその席で使える。契約者からゲストパスをもらえて有料契約も無料トライアルも初めての人は Pro を7日間試せる。オープンソースの開発者は Claude for Open Source に申し込める。どれにも当てはまらない人は無料の講座で学んでから Pro を検討する](flow.webp "上から順に確かめてください")

## 7日間試せる「ゲストパス」 {#guest-pass}

ゲストパスは、Claude の契約者が知り合いに渡せる招待です。特に断りがなければ、もらった人は **Pro プランを7日間無料**で試せます。Pro には Claude Code が含まれています。

使えるのは、次の条件に合う人です。

- Claude の有料契約も、無料トライアルも、一度も使ったことがない（Team や Enterprise を含む）
- Pro プランが提供されている地域にいる
- 有効な支払い方法を登録できる

パスは1人1回までです。

:::warning 解約しないと、自動で有料になります
トライアルの間、プランの料金はかかりません。ただし、終わる前に解約しないと Pro の契約がそのまま続き、その時点の通常料金が請求されます。続けるつもりがなければ、最終日になる前に解約してください。解約しても、トライアルが終わるまでは使えます。
:::

### ゲストパスはどこでもらえる？

すでに Claude を契約している知り合いに聞くのが確実です。規約では、パスを渡せるのは、特に断りがなければ Pro か Max を31日以上続けて契約している人とされています。

契約している人は、Claude Code の中で次のコマンドを入力するとパスを共有できます。対象のアカウントでなければ、このコマンドは表示されません。

```text title="Claude Code の中で入力"
/passes
```

ゲストパスは知り合いに渡すためのもので、販売したり、クーポンサイトや紹介リンクの交換サイトに載せたりすることは規約で禁止されています。見知らぬ人が売っているパスには手を出さないでください。

## API の無料クレジットはない {#api-credits}

「API の無料クレジットで Claude Code を動かす」という方法を見かけることがあります。ところが公式ドキュメントを見ると、Claude API には無料枠も、自分で申し込めるトライアルもありません。新しいアカウントに無料クレジットも付きません。

API で使うなら、Claude Console でクレジットを買います。最低購入額は5ドルです。月額の契約はいりませんが、使ったトークンの分だけクレジットが減っていきます。

### 別のモデルにつなぐ方法は、サポートの対象外

Claude Code の接続先を、ほかの会社の無料モデルに差し替える方法を紹介した記事もあります。Anthropic は、ゲートウェイ（接続を中継するサービス）を通して Claude Code を Claude 以外のモデルにつなぐことをサポートしていません。中継に使う他社の製品も、推奨や監査はしていないと書かれています。

初めての人には向きません。うまく動かないとき、Claude Code の問題なのか、つないだモデルの問題なのかを切り分けにくいからです。

## オープンソースの開発者なら申し込める {#open-source}

Claude for Open Source は、オープンソースに貢献している人に Claude Ultra を6か月無料で提供するプログラムです。広く使われているパッケージの管理者や、過去12か月に自分のものではないリポジトリで100件以上のプルリクエストがマージされた人などが対象です。

6か月が過ぎると無料の契約は終わります。もともと有料プランに入っていなかった人は、無料プランに戻ります。

## 無料プランのままでできること {#free-plan}

Claude Code は使えなくても、Claude の無料プランでできることはあります。料金ページの比較表から、始めたばかりの人に関係のあるものを抜き出しました。

| 機能 | Free | Pro |
| --- | --- | --- |
| チャット（Web・スマホ・デスクトップ） | できる | できる |
| Web 検索 | できる | できる |
| ファイルの作成と編集 | できる | できる |
| アーティファクトの作成 | できる | できる |
| プロジェクト | 5つまで | できる |
| 使えるモデル | Sonnet・Haiku | Sonnet・Haiku・Opus など |
| **Claude Code** | **できない** | **できる** |

どちらのプランにも、5時間ごとと1週間ごとの使用量の上限があります。

### 小さなツールなら、チャットで作れる

無料プランでまず試してほしいのが**アーティファクト**です。チャットで頼むと、1ページだけの Web サイトや小さなツールを Claude が作り、会話の横に表示してくれます。たとえば、こう頼みます。

```text title="チャットに入力"
割り勘の計算ができる小さなツールを作ってください。
合計金額と人数を入れると、1人分の金額が出るようにしてください。
```

作ってもらい、動かして、直してほしいところを言葉で伝える。この進め方は、Claude Code でも変わりません。

アーティファクトが作られないときは、**Settings > Capabilities** を開き、コードの実行とファイル作成の設定がオンになっているか見てください。

違いは、作業する場所です。アーティファクトは Claude の画面の中に作られます。自分のプロジェクトのファイルを読んで、書き換えてもらう作業は Claude Code の役目です。

## Claude Code を無料で学ぶ {#learn-free}

契約する前に、どんな画面で、どう頼むのかを見ておくことはできます。

| 教材 | 内容 |
| --- | --- |
| [Claude Code の公式ドキュメント](https://code.claude.com/docs/ja/overview) | 日本語で読める。インストールから各機能の説明まで |
| [Claude Code 101](https://academy.claude.com/courses/claude-code-101)（Claude Academy） | 英語。Anthropic の無料の自習コース。インストールから [CLAUDE.md](/blog/claude-md/) やスキルまで |
| [Claude Code 入門](/claude-code/)（Nipporia AI Academy） | 日本語。当サイトの動画講座で、全20回のうち6回が無料 |

手を動かして練習する段階になったら、Claude Code を使えるアカウントが必要です。

:::cta 契約する前に、実際の画面を見てみませんか
Nipporia AI Academy の「Claude Code 入門」は、第1・4・10・12・15・18回を登録なしで見られます。はじめてのセッションの始め方や、上手な頼み方を、日本語の動画で確かめてから契約を決められます。
:::

## いちばん安く始めるには {#cheapest}

個人で続けて使うなら、いちばん安い契約は **Pro の月20ドル**です。年払いなら月17ドル相当になりますが、最初に200ドルをまとめて払います。

| 始め方 | 最初に払う額 | 向いている人 |
| --- | --- | --- |
| Pro（月払い） | 20ドル | 1か月しっかり試したい |
| Claude Console（API） | 5ドルから | 短い作業で一度だけ動かしてみたい |

金額は公式ページの表示で、税は含まれていません。変わることもあるので、契約の前に [Claude の料金ページ](https://claude.com/pricing) を見てください。Max や Ultra との違いは、[Claude Code の料金はいくら？](/blog/claude-code-pricing/) にまとめています。

迷ったら、Pro の月払いを1か月だけ試すのがわかりやすい方法です。使用量クレジットをオンにしなければ、使った量で金額が変わることはありません。

### 1か月でやめたいとき

1. Web 版かデスクトップアプリで Claude にログインします。
2. 左下の名前（またはイニシャル）を押し、**Settings** を開きます。
3. **Billing** に進み、**Cancel** を押します。

次の請求を避けるには、請求日の24時間前までに解約します。解約しても、支払い済みの期間が終わるまでは Pro を使えます。スマホアプリから契約した場合は、そのアプリから解約してください。支払ったお金は、原則として返金されません。

## 気づかないうちに請求されないために {#avoid-charges}

確かめておきたいことが2つあります。

1つ目は、パソコンに `ANTHROPIC_API_KEY` という環境変数が残っていないかどうかです。Claude Code が「このキーを使うか」を聞いてきたときに承認すると、契約しているプランより API キーが優先され、API の料金がかかります。どの方法でログインしているかは、Claude Code の中で `/status` を実行するとわかります。

2つ目は、**使用量クレジット**です。オンにすると、プランの上限を超えても作業を続けられますが、その分は別に請求されます。使わないなら、claude.ai の **Settings > Usage** でオフにしておきます。

## まとめ

Claude の無料プランで Claude Code は使えません。知り合いからゲストパスをもらえるなら、7日間の無料トライアルがいちばん手軽です。もらえないなら、無料の講座で使い方を見てから、Pro を月払いで1か月試してください。

契約が決まったら、[Claude Code の始め方](/blog/claude-code-getting-started/) の手順でインストールへ進めます。
