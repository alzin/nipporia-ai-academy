---
title: Claude Code の料金はいくら？Pro・Max・Ultra の違いと選び方
description: Claude Code は無料プランでは使えません。個人なら Pro（月20ドル、年払いなら月17ドル）から使えます。Pro・Max・Ultra・Team・API の料金と違い、上限に達したときの選択肢を公式情報だけでまとめました。
published: 2026-12-21
updated: 2026-12-21
factChecked: 2026-12-21
category: claude-code-basics
keyword: claude code 料金
tags: [Claude Code, 料金, Pro, Max, Ultra]
image: cover.webp
imageAlt: 「Claude Code の料金はいくら？ Pro・Max・Ultra の違いと選び方」という記事タイトルと、高さの違う3つのコインの山とノートパソコンを描いたイラスト
author: editorial
draft: false
summary:
  - Claude Code は無料プランでは使えません。Pro・Max・Ultra・Team・Enterprise のどれかに入るか、Claude Console（API の従量課金）で使います。
  - 個人向けの料金は Pro が月20ドル（年払いなら月17ドル相当）、Max が月100ドル、Ultra が月200ドルです。公式ページの金額はドル表記で、税は含まれていません。
  - Max は Pro の5倍、Ultra は週あたり Pro の10倍の使用量です。どのプランでも、チャットと Claude Code は同じ使用量の枠を分け合います。
  - 公式のサポート記事は、Pro の上限によく当たるようになったら Max へのアップグレードを考えるよう案内しています。
  - 環境変数 `ANTHROPIC_API_KEY` が設定されていると、サブスクリプションではなく API の料金で請求されることがあります。
faq:
  - q: Claude Code は無料で使えますか？
    a: 使えません。公式ドキュメントには「無料の claude.ai プランには Claude Code アクセスは含まれていません」と書かれています。料金ページの比較表でも、Free プランの Claude Code は「No」です。
  - q: 日本円だといくらですか？
    a: 公式の料金ページは米ドルで表示されていて、税は含まれていません。この記事では円に換算した金額は書いていません。契約する前に、[Claude の料金ページ](https://claude.com/pricing) で最新の金額を確かめてください。
  - q: Pro と Max はどちらを選べばいいですか？
    a: まずは Pro で十分です。公式のサポート記事では、上限によく当たり、大きなリポジトリでもっと容量が必要になったら Max へのアップグレードを考えるよう案内しています。Max の使用量は Pro の5倍です。
  - q: 年払いはできますか？
    a: 年払いができるのは Pro と Team です。Pro は年払いにすると月17ドル相当（最初に200ドルを一括で支払い）になります。Max と Ultra は月払いです。
  - q: Max や Ultra についてくる API クレジットは Claude Code に使えますか？
    a: 使えません。サポート記事によると、Max と Ultra の毎月の API クレジットは、Claude Code や Claude のアプリでは使えません。使用量クレジットにも回せません。
  - q: チャットで Claude を使うと、Claude Code の使用量も減りますか？
    a: 減ります。Claude Code はプランのほかの機能と同じ使用量の上限を共有していて、ターミナルでの作業とチャットは1つの枠から使われます。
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
  - title: Feature availability - Claude Code Docs
    url: https://code.claude.com/docs/en/feature-availability
    publisher: Anthropic
  - title: Plans & pricing - Claude
    url: https://claude.com/pricing
    publisher: Anthropic
  - title: Use Claude Code with your Pro, Max, or Ultra plan - Claude Help Center
    url: https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-or-max-plan
    publisher: Anthropic
  - title: Use Claude Code with your Team or Enterprise plan - Claude Help Center
    url: https://support.claude.com/en/articles/11845131
    publisher: Anthropic
---

Claude Code を使うのにいくらかかるのか、どのプランに入ればいいのか。この記事では、その答えを Anthropic の公式ページだけを元にまとめました。

先に結論を書きます。**Claude Code は無料プランでは使えません。** 個人で使うなら、いちばん安いのは Pro プランで、月払いなら月20ドル、年払いなら月17ドル相当です。金額は2026年12月21日の時点で、公式の料金ページと照らし合わせています。

## Claude Code が使えるプランと料金

Claude Code を使う方法は、大きく分けて2つあります。毎月決まった額を払う**サブスクリプション**（Pro・Max・Ultra・Team・Enterprise）と、使った分だけ払う **API の従量課金**（Claude Console）です。

| プラン | 料金（公式ページの表示） | Claude Code |
| --- | --- | --- |
| Free | 0ドル | 使えない |
| Pro | 月20ドル（年払いなら月17ドル相当） | 使える |
| Max | 月100ドル | 使える |
| Ultra | 月200ドル | 使える |
| Team | 1席あたり月20ドルから（年払い） | 使える |
| Enterprise | 1席あたり月20ドル＋税（年払い）＋API 料金での使用量 | 使える |
| Claude Console（API） | 使ったトークンの分だけ | 使える |

:::warning 無料プランでは使えません
公式ドキュメントには「無料の claude.ai プランには Claude Code アクセスは含まれていません」とあります。Claude のアプリにログインできても、Free プランのままでは Claude Code は使えません。無料で試せる条件は、[Claude Code は無料で使える？](/blog/claude-code-free/) にまとめています。
:::

公式の料金ページの金額は米ドルで、税は含まれていません。また、料金とプランは Anthropic の判断で変わることがあると書かれています。契約する前に、[Claude の料金ページ](https://claude.com/pricing) で最新の金額を確かめてください。

## 個人向けプランの違い（Pro・Max・Ultra） {#individual-plans}

個人で使う人が選ぶのは、Pro・Max・Ultra のどれかです。Claude Code で使える機能は、Max と Ultra で同じです。選ぶときにまず見るのは、**どれだけ使えるか**です。

| | Pro | Max | Ultra |
| --- | --- | --- | --- |
| 料金 | 月20ドル | 月100ドル | 月200ドル |
| 5時間ごとの上限 | 基準（1倍） | Pro の5倍 | なし※ |
| 週ごとの上限 | 基準（1倍） | Pro の5倍 | Pro の10倍 |
| 年払い | あり | なし | なし |
| 毎月の API クレジット | なし | 100ドル分 | 200ドル分 |

Pro を年払いにすると、最初に200ドルを一括で払い、月17ドル相当になります。※ Ultra で5時間ごとの上限がないのは、認証済みのアカウントです。

:::note 「Max 5x」「Max 20x」はどうなった？
以前の「Max 5x」は今の **Max**、「Max 20x」は今の **Ultra** です。公式ドキュメントに、名前が変わったことが書かれています。自分がどのプランに入っているかは、claude.ai のサブスクリプションの画面で確かめられます。
:::

Max と Ultra には、毎月の API クレジット（Claude Platform で開発するためのもの）がついてきます。ただし、このクレジットは **Claude Code や Claude のアプリでは使えません**。Claude Code の使用量を増やすためのものではないので、気をつけてください。

### チャットと Claude Code は同じ枠を使う

どのプランでも、Claude Code はプランのほかの機能と同じ使用量の上限を分け合います。ブラウザやアプリで Claude とチャットした分も、ターミナルで Claude Code に頼んだ分も、1つの枠から減っていきます。

どれだけ使えるかは、会話の長さや複雑さ、選ぶモデル、使う機能によって変わります。そのため、「何回まで使える」という決まった回数はありません。

## チームや会社で使う場合（Team・Enterprise） {#team-enterprise}

会社やチームで使うなら、Team か Enterprise です。どちらも、管理者がメンバーを招待して、請求をまとめて管理できます。

**Team** は2〜150人のチーム向けです。Claude Code はすべての席に含まれています。席は2種類あります。

| 席の種類 | 年払い（1席・月） | 月払い（1席・月） | 使用量 |
| --- | --- | --- | --- |
| Standard | 20ドル | 25ドル | Pro より多い |
| Premium | 100ドル | 125ドル | Standard の5倍 |

**Enterprise** は大規模な組織向けです。料金は1席あたり月20ドル＋税（年払い、20席から）に、API の料金で計算した使用量が加わります。使用量の費用は、使うモデルや作業によって変わります。新しいプランとセルフサービスのプランでは、Claude Code は席に含まれています。

Team と Enterprise では、GitHub のプルリクエストを Claude がレビューしてバグを探す **Code Review** も使えます。Pro・Max・Ultra では使えない機能です。

## 使った分だけ払う（Claude Console・API） {#api}

Claude Console のアカウントでログインすると、サブスクリプションではなく、API の料金で使った分だけ請求されます。請求は、使ったトークンの数で決まります。

公式の料金ページに出ている、おもなモデルの API 料金は次のとおりです（100万トークンあたり、米ドル）。

| モデル | 入力 | 出力 |
| --- | --- | --- |
| Opus 5.5 | 4ドル | 20ドル |
| Sonnet 5.5 | 2ドル | 10ドル |
| Haiku 5.5（プロンプトが10万トークン以下） | 0.10ドル | 0.50ドル |

公式ドキュメントによると、企業での導入全体では、平均の費用は開発者1人あたり1稼働日で約13ドル、月150〜250ドルです。90% のユーザーは、1稼働日あたり30ドル以下に収まっています。ただし、モデルの選び方やコードの量、使い方によって、1人あたりの費用は大きく変わります。

:::note API ではできないこと
Web 版（クラウドセッション）やモバイルの Claude Code は、claude.ai のサブスクリプションでログインしたときだけ使えます。Console の API キーでは使えません。
:::

## どのプランを選べばいい？ {#which-plan}

迷ったときの目安を、使い方ごとにまとめました。

| こんな人 | 合うプラン |
| --- | --- |
| まず試してみたい。1日に少し使う | Pro |
| Pro の上限によく当たる。大きなリポジトリで一日中使う | Max |
| Max でも足りない。5時間ごとの上限を気にせず使いたい | Ultra |
| 会社やチームで、請求と管理をまとめたい | Team または Enterprise |
| 使った分だけ払いたい。会社の API 契約で使う | Claude Console（API） |

公式のサポート記事でも、Pro の上限によく当たり、大きなリポジトリでもっと容量が必要になったら Max へのアップグレードを考えるよう案内しています。最初から大きなプランに入る必要はありません。Pro で使ってみて、足りないと感じてから上げれば十分です。

:::cta 契約したら、まず使い方を覚えましょう
どのプランでも、上手に頼めるほど少ないやりとりで済みます。Nipporia AI Academy の「Claude Code 入門」では、最初のお願いから変更の確かめ方、計画の立て方までを、1本60〜90秒の動画で見られます。20回のうち6回は登録しなくても無料です。
:::

## 上限に達したらどうなる？ {#usage-limits}

Pro と Max には、5時間ごとの上限と、週ごとの上限があります。Ultra は週ごとの上限で、認証済みのアカウントなら5時間ごとの上限はありません。上限に近づくと、警告のメッセージが出ます。

上限に達したときにできることは、次の4つです。

1. 上限がリセットされるまで待つ
2. 上のプランに変える（Pro なら Max、Max なら Ultra）
3. **使用量クレジット**をオンにして、API の標準料金で作業を続ける
4. Claude Console のアカウントに切り替えて、API の利用料を払って使う

使用量クレジットは、Claude Code の中で `/usage-credits` を実行すると管理できます。Pro・Max・Ultra では、claude.ai の **Settings > Usage** がブラウザで開きます。そこで使用量クレジットをオンやオフにしたり、今月の支出や月の上限を確かめたりできます。

## 思わぬ請求を避けるために {#avoid-surprise-charges}

### `ANTHROPIC_API_KEY` が設定されていないか確かめる

サブスクリプションに入っているのに、パソコンに `ANTHROPIC_API_KEY` という環境変数が設定されていると、Claude Code はそのキーを使うかどうかを一度だけ聞いてきます。承認すると、サブスクリプションではなく **API キーが優先**され、API の料金で請求されます。

心当たりがあるときは、次のコマンドでキーの設定を外すと、サブスクリプションに戻ります。

```bash title="Mac・Linux・WSL"
unset ANTHROPIC_API_KEY
```

どの方法でログインしているかは、Claude Code の中で `/status` を実行すると確かめられます。

### 画面に出る「Estimated cost」は請求額ではない

Claude Code の中で `/usage` を実行すると、`Estimated cost` というドルの金額が出ます。これは API のトークン数から計算した目安です。Pro・Max・Ultra では、この数字は請求額ではありません。

サブスクリプションに入っている人には、同じ画面にプランの使用量のバーや、何に使ったかの内訳が表示されます。claude.ai の **Settings > Usage** でも、今どれだけ使ったかを確かめられます。

## 使用量を節約するコツ {#save-usage}

同じプランでも、使い方しだいで長く使えます。公式ドキュメントで紹介されている方法から、始めたばかりの人でもすぐできるものを選びました。

- **関係のない作業に移るときは `/clear` で会話を新しくする**：古い会話が残っていると、そのあとのメッセージでも毎回トークンを使います。
- **作業に合ったモデルを選ぶ**：複雑な作業は Opus、範囲がはっきりした軽い作業は Opus より安い Sonnet、と使い分けます。モデルは `/model` で切り替えられます。
- **具体的に頼む**：「このコードベースを良くして」のようなあいまいな頼み方だと、Claude はたくさんのファイルを読みます。「auth.ts のログイン関数に入力検証を追加して」のように書くと、読むファイルが少なく済みます。
- **大きな作業は plan モードで計画から**：先に計画を確かめれば、方向がずれて作り直すむだを減らせます。

## まとめ

- Claude Code は無料プランでは使えません。個人なら Pro（月20ドル、年払いなら月17ドル相当）から使えます。
- Max は Pro の5倍、Ultra は週あたり Pro の10倍の使用量です。チャットと Claude Code は同じ枠を使います。
- 使った分だけ払いたいなら、Claude Console の API で使えます。
- `ANTHROPIC_API_KEY` が設定されていると、API の料金で請求されることがあります。`/status` で確かめましょう。

プランを決めたら、次はインストールです。[Claude Code の始め方](/blog/claude-code-getting-started/) で、インストールから最初のお願いまでを順番に説明しています。もう入れてある人は、[Claude Code の使い方](/blog/claude-code-how-to-use/) で毎日の頼み方と変更の確かめ方を見てください。
