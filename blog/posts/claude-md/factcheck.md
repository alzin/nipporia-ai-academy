# Fact check: claude-md (2026-12-28 JST)

All sources were fetched on 2026-12-28 (JST). Quotes are the pages' own sentences with links and formatting marks removed.

| # | Claim in the article | Source | Backing text in the source |
| --- | --- | --- | --- |
| 1 | CLAUDE.md is a markdown/plain-text file of instructions that Claude reads at the start of every session | https://code.claude.com/docs/ja/memory | 「CLAUDE.md ファイルは、プロジェクト、個人のワークフロー、または組織全体に対して Claude に永続的な指示を与えるマークダウンファイルです。」 / 「これらのファイルはプレーンテキストで記述し、Claude はすべてのセッションの開始時にそれらを読みます。」 |
| 2 | Each session starts fresh; two mechanisms carry knowledge over: CLAUDE.md and auto memory | https://code.claude.com/docs/ja/memory | 「Claude Code の各セッションは、新しいコンテキストウィンドウで始まります。CLAUDE.md ファイルと自動メモリが、セッション間で知識を保持します。」 |
| 3 | Comparison table: who writes it, contents, best use | https://code.claude.com/docs/ja/memory | 「\| 誰が書くか \| あなた \| Claude \|」 / 「\| 何が含まれるか \| 指示とルール \| 学習とパターン \|」 / 「\| 用途 \| コーディング標準、ワークフロー、プロジェクトアーキテクチャ \| あなたの好み、Claude に与える修正、Claude がコードから導き出せないプロジェクトコンテキスト \|」 |
| 4 | No required format | https://claude.com/ja/resources/articles/using-claude-md-files | 「必須のフォーマットはありません。」 |
| 5 | Headings and bullet lists are the recommended structure | https://code.claude.com/docs/ja/memory | 「関連する指示をマークダウンヘッダーと箇条書きの下にグループ化してください。」 |
| 6 | Long conversations are summarized; instructions given only in chat may be lost; the project root CLAUDE.md is read again from disk | https://code.claude.com/docs/ja/glossary | 「プロジェクトルートの CLAUDE.md と自動メモリは圧縮後も保持されますが、会話の中でのみ与えられた指示は失われる可能性があります。」 |
| 7 | The project root CLAUDE.md is reloaded from the file after summarizing | https://code.claude.com/docs/ja/context-window | 「\| プロジェクトルート CLAUDE.md とスコープなしルール \| ディスクから再度読み込まれます \|」 |
| 8 | Project location: ./CLAUDE.md or ./.claude/CLAUDE.md, shared with the team through source control | https://code.claude.com/docs/ja/memory | 「プロジェクトの CLAUDE.md は、./CLAUDE.md または ./.claude/CLAUDE.md のいずれかに保存できます。」 / 「これらの指示はバージョン管理を通じて共有されるため」 |
| 9 | CLAUDE.local.md: personal, this project only (sandbox URLs, test data), add to .gitignore | https://code.claude.com/docs/ja/memory | 「\| ローカル指示 \| ./CLAUDE.local.md \| 個人的なプロジェクト固有の設定。.gitignore に追加してください \| サンドボックス URL、推奨テストデータ \| 自分のみ（現在のプロジェクト） \|」 |
| 10 | ~/.claude/CLAUDE.md applies to all of your projects; use it for response style and similar preferences | https://code.claude.com/docs/ja/claude-directory | 「このファイルには、応答スタイル、コミット形式、個人的な規約など、どこでも適用される好みのみを記述してください。」 / 「このマシン上のすべてのプロジェクトでセッション開始時に読み込まれます」 |
| 11 | On Windows the folder is %USERPROFILE%\.claude | https://code.claude.com/docs/ja/claude-directory | 「Windows では、パスは %USERPROFILE%\.claude です。」 |
| 12 | Files are joined, not overridden | https://code.claude.com/docs/ja/memory | 「発見されたすべてのファイルは、互いに上書きするのではなく、コンテキストに連結されます。」 |
| 13 | If instructions conflict, Claude may follow either one | https://code.claude.com/docs/ja/memory | 「2 つの指示が矛盾している場合、Claude は 1 つを任意に選択する可能性があります。」 |
| 14 | An organization can deploy a CLAUDE.md for every user of a machine | https://code.claude.com/docs/ja/memory | 「組織は、マシン上のすべてのユーザーに適用される一元管理の CLAUDE.md をデプロイできます。」 |
| 15 | Subfolder CLAUDE.md files load when Claude works with files there; CLAUDE.md and CLAUDE.local.md in the working folder load at launch (diagram) | https://code.claude.com/docs/ja/memory | 「作業ディレクトリより上のディレクトリ階層内の CLAUDE.md および CLAUDE.local.md ファイルは起動時にロードされます。サブディレクトリ内のファイルはオンデマンドでロードされます。」 / 「Claude がそのサブディレクトリ内の別のファイルを読み取り、書き込み、または編集した時点で、Claude Code はそれぞれをロードします。」 |
| 16 | /init analyzes the folder and creates a CLAUDE.md; with an existing file it suggests improvements instead of overwriting | https://code.claude.com/docs/ja/memory | 「Claude はコードベースを分析し、発見したビルドコマンド、テスト指示、プロジェクト規約を含むファイルを作成します。CLAUDE.md が既に存在する場合、/init は上書きするのではなく改善を提案します。」 |
| 17 | Commands: cd your-project, claude, /init | https://claude.com/ja/resources/articles/using-claude-md-files | 「cd your-project」 / 「Claude Code のセッションで」 / 「/init」 |
| 18 | After /init the work is mostly deleting lines | https://code.claude.com/docs/ja/best-practices | 「/init はコードベースから初期バージョンを生成します。そこからの作業は主に行を削ることです。」 |
| 19 | Desktop app: you can ask for a CLAUDE.md in words (the article gives the example prompt in Japanese) | https://code.claude.com/docs/ja/desktop-quickstart | 「Create a CLAUDE.md with instructions for this codebase」 |
| 20 | Desktop app: Environment card, Instructions, Draft for me; local sessions; panel beside the chat | https://code.claude.com/docs/ja/desktop | 「ローカルセッションで、パネルのEnvironmentカードにInstructionsとMemoryが表示されている場合は、フォルダの CLAUDE.md と、コンピューターに保存されている自動メモリを表示および編集できます」 / 「セッション詳細パネルは、チャットの横に表示されるカードのセットで」 / 「Instructionsが空の場合は、Draft for meをクリックすると、Claude がフォルダ内のファイルから指示を提案します」 |
| 21 | Desktop requirement: Pro, Max, Ultra, Team or Enterprise, and Claude Desktop v18.19841.0 or later | https://code.claude.com/docs/ja/desktop | 「要件：Pro、Max、Ultra、Team、または Enterprise プランと、Claude Desktop v18.19841.0 以降」 |
| 22 | /memory lists the locations, opens the chosen file in an editor, and creates a missing file | https://code.claude.com/docs/ja/memory | 「/memory コマンドは、ユーザーおよびプロジェクトスコープ全体にわたる CLAUDE.md、CLAUDE.local.md、およびその他のメモリファイルの場所をリストします。」 / 「任意のファイルを選択してエディタで開きます。まだ存在しないファイルを選択すると、最初にそれが作成されます。」 |
| 23 | Claude reads the code at every task and finds structure and tools itself | https://code.claude.com/docs/ja/best-practices | 「Claude はすべてのタスクをコードを読むことから始め」 / 「ファイル構成、規約、テストフレームワーク、既存コンポーネントの作り方を見つけ出し」 |
| 24 | The two questions to ask before writing something down; if both are yes, leave it out | https://code.claude.com/docs/ja/best-practices | 「コードを読めばこれを見つけられるか？」 / 「実際に探しに行くか？」 / 「両方とも「はい」なら、書かないでおきましょう。」 |
| 25 | Write: check commands, decisions not in the repo, old patterns not to copy, things corrected twice | https://code.claude.com/docs/ja/best-practices | 「このリポジトリで作業を確認する方法：正確なテスト、型チェック、lint のコマンド」 / 「チームが会議で決めたこと」 / 「あちこちにあるが新しいコードでは真似してはいけない古いパターン」 / 「すでに 2 回修正しなければならなかったこと」 |
| 26 | Do not write: long procedures (use a skill) | https://code.claude.com/docs/ja/memory | 「エントリが複数ステップの手順である場合、またはコードベースの 1 つの部分にのみ関連する場合は、代わりに スキル または パススコープ付きルール に移動してください。」 |
| 27 | Do not write: API keys, credentials, database connection strings; treat the file as a document that could be public | https://claude.com/ja/resources/articles/using-claude-md-files | 「機密情報、API キー、認証情報、データベース接続文字列、詳細なセキュリティ脆弱性情報などは含めないでください。」 / 「公開可能なドキュメントとして扱います。」 |
| 28 | Write instructions that can be checked, Claude follows specific ones more consistently; three vague vs. specific pairs | https://code.claude.com/docs/ja/memory | 「指示が具体的かつ簡潔であるほど、Claude はより一貫してそれに従います。」 / 「検証可能なほど具体的な指示を書いてください。」 / 「「コードを適切にフォーマットする」ではなく「2 スペースのインデントを使用する」」 / 「「変更をテストする」ではなく「コミット前に npm test を実行する」」 / 「「ファイルを整理しておく」ではなく「API ハンドラーは src/api/handlers/ に存在する」」 |
| 29 | To confirm the file loaded: /context all in a new session, Memory files list | https://code.claude.com/docs/ja/memory | 「ファイルがロードされたことを確認するには、新しいセッションで /context all を実行し、Memory files の下のリストを確認してください。」 |
| 30 | When to add a line: Claude made the same mistake twice, or you retype the same explanation | https://code.claude.com/docs/ja/memory | 「Claude が同じ間違いを 2 回目に犯した場合」 / 「前回のセッションで入力した同じ修正または説明をチャットに再度入力する場合」 |
| 31 | Two prompts quoted from the prompt library | https://code.claude.com/docs/ja/prompt-library | 「このプロジェクトは名前付きエクスポートを使っているのに、デフォルトエクスポートを使うことが繰り返されています。同じことが起きないように CLAUDE.md にルールを追加してください」 / 「このセッションで行ったことを要約し、CLAUDE.md に追加すべき内容を提案してください」 |
| 32 | Target: 200 lines or fewer per file; longer files use more context and are followed less | https://code.claude.com/docs/ja/memory | 「CLAUDE.md ファイルあたり 200 行以下を目標にしてください。より長いファイルはより多くのコンテキストを消費し、遵守を減らします。」 |
| 33 | Rules with paths load only when Claude works with matching files; example with src/api/**/*.ts | https://code.claude.com/docs/ja/memory | 「これらの条件付きルールは、指定されたパターンに一致するファイルで Claude が作業するときにのみ適用されます。」 / 「src/api/**/*.ts」 |
| 34 | The openapi.yaml example rule is based on the docs example | https://code.claude.com/docs/ja/best-practices | 「Every new endpoint needs an entry in openapi.yaml, CI fails without it」 |
| 35 | Skills load when invoked or when Claude judges them relevant; they live in .claude/skills/ | https://code.claude.com/docs/ja/memory | 「呼び出すときまたは Claude がプロンプトに関連していると判断したときにのみロードされます。」 |
| 36 | Skills are stored in .claude/skills/ | https://code.claude.com/docs/ja/best-practices | 「.claude/skills/<name>/SKILL.md に保存された手順やチームの知識です。」 |
| 37 | @ imports are loaded together with CLAUDE.md, so they do not reduce context | https://code.claude.com/docs/ja/memory | 「インポート は長いファイルを整理するのに役立ちますが、インポートされたファイルはそれをインポートする CLAUDE.md と一緒にロードされるため、コンテキストコストは削減されません。」 |
| 38 | README.md can be imported with @README.md; the Japanese docs show a CLAUDE.md written in Japanese | https://code.claude.com/docs/ja/memory | 「プロジェクトの概要については @README.md を、このプロジェクトで利用可能な npm コマンドについては @package.json を参照してください。」 |
| 39 | If a file is missing from Memory files, Claude cannot see it; subfolder files are not in that list and show a Loaded line when read | https://code.claude.com/docs/ja/memory | 「そこにないファイルがある場合、Claude はそれを見ることができません。」 / 「起動時ではなくオンデマンドで読み込まれるため、Memory files の下には表示されません。読み込まれると、そのパスを含む Loaded 行がターミナルに表示されます。」 |
| 40 | /doctor prompt-audit looks for old and conflicting instructions, changes nothing until asked, needs v2.1.283 | https://code.claude.com/docs/ja/memory | 「提案された編集を含む調査結果のレポートが表示され、Claude に適用するよう依頼するまでファイル内の何も変更されません。」 / 「/doctor prompt-audit には Claude Code v2.1.283 以降が必要です。」 |
| 41 | A line in an overlong file gets buried; adding IMPORTANT probably will not fix it; use a hook instead | https://code.claude.com/docs/ja/best-practices | 「IMPORTANT を追加してもおそらく解決しません。ファイルが長くなりすぎてその行が埋もれているか、その行が例外を許さないルールであるかのどちらか」 |
| 42 | CLAUDE.md is context, not enforcement; strict compliance is not guaranteed | https://code.claude.com/docs/ja/memory | 「これらは強制的な設定ではありません。」 / 「厳密な準拠を保証することはできません。」 |
| 43 | Hooks run at fixed moments whatever Claude decides | https://code.claude.com/docs/ja/memory | 「フックはシェルコマンドとして固定されたライフサイクルイベントで実行され、Claude が何をすることに決めたかに関係なく適用されます。」 |
| 44 | Hooks and deny rules are applied by Claude Code itself | https://code.claude.com/docs/ja/best-practices | 「フック、拒否ルール、管理設定などがこれに当たります。モデルが何をすると判断したかにかかわらず、Claude Code は毎回これを適用します。」 |
| 45 | Instructions such as "never edit" are requests, not guarantees; Claude follows them almost every time | https://code.claude.com/docs/ja/features-overview | 「CLAUDE.md やスキルに書かれた「.env は決して編集しない」といった指示は要望であり、保証ではありません。」 |
| 46 | Claude follows such a line almost every time | https://code.claude.com/docs/ja/best-practices | 「Claude はほぼ毎回これらに従います。」 |
| 47 | AGENTS.md is a project instruction file for AI coding agents | https://code.claude.com/docs/ja/glossary | 「AI コーディングエージェント向けに作成するプロジェクト指示のマークダウンファイル。」 |
| 48 | AGENTS.md is read when there is no CLAUDE.md; needs v2.1.277 | https://code.claude.com/docs/ja/memory | 「既定では、Claude はワーキングディレクトリまたはその上位ディレクトリに CLAUDE.md がない場合にのみ AGENTS.md を読み込みます。」 / 「AGENTS.md を直接読み込むには Claude Code v2.1.277 以降が必要です。」 |
| 49 | Adding CLAUDE.md or CLAUDE.local.md stops AGENTS.md from loading by default; import it with @AGENTS.md | https://code.claude.com/docs/ja/best-practices | 「リポジトリにすでに AGENTS.md がある場合、CLAUDE.md または CLAUDE.local.md を追加するまでは Claude がそれを読み込みます。両方を Claude に読ませるには、追加するファイルに AGENTS.md をインポートしてください。」 |
| 50 | "Remember this" goes to auto memory; ask explicitly to add something to CLAUDE.md | https://code.claude.com/docs/ja/memory | 「Claude はそれを自動メモリに保存します。代わりに CLAUDE.md に指示を追加するには、Claude に直接「これを CLAUDE.md に追加する」と尋ねるか」 |
| 51 | Course facts: lesson 12 of 入門 is about CLAUDE.md, 1分23秒, free, no registration needed | landing/claude-code/index.html | 「第12回・1分23秒」 / 「CLAUDE.md でプロジェクトのルールを伝える」 / 「「入門」は第1・4・10・12・15・18回」 / 「登録しなくても見られます。」 |

The two templates and the example prompt for the desktop app were written for this article. They follow the official guidance above and are labelled as examples, not as official text.

Left out on purpose: the claude.com article says CLAUDE.md becomes part of the system prompt, but the current docs say it is delivered as a user message after the system prompt, so the article says nothing about it. The same article mentions a `#` shortcut that the current memory page does not list. Size limits for subfolder files and the organization settings were left out because beginners do not need them.

## Second pass

Independent re-check on 2026-12-28 (JST): every source page was downloaded again and each quoted sentence was matched against the fresh copy with a script. The article was then read again line by line against the quotes, including commands, file paths, menu labels, version numbers, plan names and the labels in places.webp.

second pass: 51 claims confirmed
