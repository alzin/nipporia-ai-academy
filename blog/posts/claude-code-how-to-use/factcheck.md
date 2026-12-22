# Fact check: claude-code-how-to-use (2026-12-23 JST)

All sources were fetched on 2026-12-23 (JST). Quotes are the Japanese docs' own sentences with links and formatting marks removed.

| # | Claim in the article | Source | Backing text in the source |
| --- | --- | --- | --- |
| 1 | Basic loop: ask, check, correct. Claude gathers context, acts and verifies; you can interrupt or redirect at any time | https://code.claude.com/docs/ja/how-claude-code-works | 「Claude はコンテキストの収集、アクションの実行、結果の検証という 3 つのフェーズを経て作業を進めます。」 / 「任意の時点で中断して Claude を別の方向に導いたり、追加のコンテキストを提供したり、別のアプローチを試すよう求めたりできます。」 |
| 2 | What Claude Code can do: file operations, search, execution, web (table) | https://code.claude.com/docs/ja/how-claude-code-works | 「ファイルの読み取り、コードの編集、新規ファイルの作成、名前の変更と再編成」 / 「パターンによるファイルの検索、正規表現によるコンテンツの検索、コードベースの探索」 / 「シェルコマンドの実行、サーバーの起動、テストの実行、git の使用」 / 「Web の検索、ドキュメントの取得、エラーメッセージの調査」 |
| 3 | Works in non-code folders such as notes and documents: search, edit, reorganize | https://code.claude.com/docs/ja/common-workflows | 「Claude Code はどのディレクトリでも機能します。ノートボルト、ドキュメントフォルダ、またはマークダウンファイルの任意のコレクション内で実行して、コードと同じ方法でコンテンツを検索、編集、再編成します。」 |
| 4 | Terminal start: cd to the project, run claude; replace the path | https://code.claude.com/docs/ja/quickstart | 「cd /path/to/your/project claude」 / 「/path/to/your/project は、作業したいプロジェクトのパスに置き換えてください。」 |
| 5 | Desktop start: Code tab, environment Local, then the project folder | https://code.claude.com/docs/ja/desktop-quickstart | 「サイドバー上部の Code タブをクリックします。」 / 「最初のコントロールである環境セレクタをクリックし、Local グループの一番上の項目を選択します。次に、環境セレクタの横にあるプロジェクトフォルダのコントロールをクリックし、Open folder… を選択して、プロジェクトのディレクトリを選択します。」 |
| 6 | Desktop: type the request and press Enter | https://code.claude.com/docs/ja/desktop | 「Claude に実行させたいことを入力してEnterキーを押して送信します。」 |
| 7 | Docs recommend starting with a small project you know well | https://code.claude.com/docs/ja/desktop-quickstart | 「よく知っている小さなプロジェクトから始めてください。」 |
| 8 | Claude Code reads the files it needs; no need to paste contents | https://code.claude.com/docs/ja/quickstart | 「Claude Code は必要に応じてプロジェクトファイルを読み取ります。コンテキストを手動で追加する必要はありません。」 |
| 9 | Overview prompt example | https://code.claude.com/docs/ja/prompt-library | 「このコードベースの概要を教えてください。アーキテクチャ、主要なディレクトリ、各部分がどのようにつながっているかを含めてください」 |
| 10 | Name the file, describe the symptom, say what fixed looks like; usually saves one round of corrections | https://code.claude.com/docs/ja/best-practices | 「ファイル名を挙げ、症状を説明し、「修正された」状態がどういうものかを最初に伝えれば、たいていは後の修正の手間を 1 回分省けます。」 |
| 11 | Vague vs. specific example: login bug | https://code.claude.com/docs/ja/quickstart | 「次のように依頼する代わりに：'バグを修正してください'」 / 「ユーザーが間違った認証情報を入力した後に空白の画面が表示されるログインバグを修正してください」 |
| 12 | Vague vs. specific example: auth.ts | https://code.claude.com/docs/ja/costs | 「「このコードベースを改善する」のような曖昧なリクエストは広範なスキャンをトリガーします。「auth.ts のログイン関数に入力検証を追加する」のような具体的なリクエスト」 |
| 13 | No need to specify which files to read or commands to run; delegate like to a colleague | https://code.claude.com/docs/ja/how-claude-code-works | 「有能な同僚に仕事を任せるときのことを考えてみてください。コンテキストと方向性を伝えたら、細部は Claude に任せましょう」 / 「どのファイルを読むべきか、どのコマンドを実行すべきかを指定する必要はありません。それは Claude が判断します。」 |
| 14 | @ plus a file name adds a file (terminal and desktop) | https://code.claude.com/docs/ja/desktop | 「@ の後にファイル名を入力して、ファイルを会話コンテキストに追加します。」 |
| 15 | @ in the terminal mentions a file | https://code.claude.com/docs/ja/interactive-mode | 「ファイルパスオートコンプリートをトリガーします。」 |
| 16 | Images: drag into the Claude Code window | https://code.claude.com/docs/ja/common-workflows | 「Claude Code ウィンドウに画像をドラッグアンドドロップする」 |
| 17 | Desktop: files and images can be dragged into the prompt | https://code.claude.com/docs/ja/desktop | 「ファイルをプロンプトに直接ドラッグアンドドロップします。」 |
| 18 | Terminal image paste: Ctrl+V, Alt+V on Windows | https://code.claude.com/docs/ja/common-workflows | 「画像をコピーして、CLI に Ctrl+V で貼り付ける。または Alt+V を Windows と WSL で使用する」 |
| 19 | Claude stops when the work looks finished; give it a check to run and it fixes itself | https://code.claude.com/docs/ja/best-practices | 「Claude は作業が完了したように見えた時点で停止します。」 / 「変更を加え、チェックを実行し、何かが壊れていれば出力を読んで修正し、再びチェックを実行します。」 / 「run the auth tests after, and keep going until they pass」 |
| 20 | Ask for evidence: the commands run and their output | https://code.claude.com/docs/ja/best-practices | 「Claude に証拠を求めてください。実行したコマンドとその出力、またはスクリーンショットです。」 |
| 21 | Permission mode decides what Claude does without asking | https://code.claude.com/docs/ja/permission-modes | 「権限モードは、セッション内で Claude が事前に確認を求めずに実行できるアクションを設定します。」 |
| 22 | Mode table: Manual (default) reads files in the folder without asking; for sensitive work and unfamiliar code | https://code.claude.com/docs/ja/permission-modes | 「作業ディレクトリ内のファイル読み取りと、サブエージェントの起動などの操作 \| 機密性の高い作業、慣れていないコード」 |
| 23 | Mode table: Accept edits adds file edits and common file system commands; for reviewing changes afterwards | https://code.claude.com/docs/ja/permission-modes | 「読み取り、ファイル編集、一般的なファイルシステムコマンド（mkdir、touch、mv、cp など）」 / 「事実後にエディターまたは git diff 経由で変更をレビューしたい場合、各編集をインラインで承認するのではなく acceptEdits を使用します。」 |
| 24 | Mode table: Plan explores and proposes a plan before work | https://code.claude.com/docs/ja/permission-modes | 「plan モードは、作業を始める前に調査と変更の提案を行うよう Claude に指示します。」 |
| 25 | Mode table: Auto runs almost everything with a background safety check by a separate model; long tasks, fewer prompts | https://code.claude.com/docs/ja/permission-modes | 「すべて（バックグラウンドの安全性チェック付き） \| 長時間のタスク、プロンプト疲れの軽減」 / 「分類器モデルが実行前にアクションをレビューし、リスクがあると判断したものをブロックします。」 / 「Claude Code は、bypassPermissions を含むどのモードでも、次の操作を自動承認しません。」 |
| 26 | From v2.1.283, terminal and VS Code sessions start in auto mode unless settings change it | https://code.claude.com/docs/ja/permission-modes | 「Claude Code v2.1.283 以降では、auto モードはインタラクティブターミナルと VS Code セッションの組み込みの開始権限モードです。」 / 「設定ファイルの permissions.defaultMode」 |
| 27 | Auto mode does not guarantee safety (quoted) | https://code.claude.com/docs/ja/permission-modes | 「auto モードは権限プロンプトを減らしますが、安全性を保証するものではありません。」 |
| 28 | Shift+Tab cycles modes; first press from auto gives Manual; status bar shows ⏸ manual mode on | https://code.claude.com/docs/ja/permission-modes | 「Shift+Tab を押して権限モードをサイクルします。auto からの場合、最初のプレスで default に切り替わり」 / 「default の場合はグレーの ⏸ manual mode on」 |
| 29 | claude --permission-mode default starts in Manual | https://code.claude.com/docs/ja/permission-modes | 「Manual モード：claude --permission-mode default」 |
| 30 | Desktop: mode selector under the prompt box; remembered per folder; check it before the first message | https://code.claude.com/docs/ja/desktop | 「プロンプトボックスの下の行にあるモードセレクタ」 / 「ローカルセッションで選択したモードはフォルダごとに記憶され」 / 「最初のメッセージを送信する前に権限モードを確認してください。」 |
| 31 | Manual asks before edits and commands | https://code.claude.com/docs/ja/how-claude-code-works | 「Manual: Claude はファイル編集とシェルコマンドの前に確認します」 |
| 32 | Read-only commands such as ls run without asking in Manual | https://code.claude.com/docs/ja/security | 「ls、cat、git status などの 読み取り専用コマンド の組み込みセットは、確認なしで実行されます」 |
| 33 | Accept edits mode edits files in the folder without asking, except protected paths | https://code.claude.com/docs/ja/permission-modes | 「acceptEdits モードでは Claude はプロンプトなしに作業ディレクトリ内のファイルを作成および編集できます。」 / 「保護されたパス への書き込み」 |
| 34 | Permission prompt: Yes / No, Tab opens a comment field, Enter sends; No with a comment lets Claude continue; No without one stops | https://code.claude.com/docs/ja/permissions | 「ほとんどの権限プロンプトで、Yes または No に移動し、Tab を押してそのオプションのコメントフィールドを開きます。」 / 「Enter：コメントが添付された状態で回答を送信します。」 / 「Claude Code はコメントを Claude に拒否の理由として送信し、Claude は作業を続けます。メインの会話からのプロンプトでコメントなしで No を選択すると、Claude Code はターンを停止します。」 |
| 35 | Desktop diff view: click +12 -1, hover a line, click +, Enter adds, Cmd/Ctrl+Enter sends; Claude makes the changes and shows a new diff | https://code.claude.com/docs/ja/desktop | 「+12 -1 などの行数をクリックするか」 / 「行にカーソルを合わせ、行番号の横に表示される + をクリックしてコメントボックスを開きます。フィードバックを入力してEnterキーを押してコメントを追加します。」 / 「macOS：Cmd+Enterを押す」 / 「Windows：Ctrl+Enterを押す」 / 「Claude はコメントを読み取り、要求された変更を加えます。これは確認できる新しい差分として表示されます。」 |
| 36 | /diff shows Claude's edits and other uncommitted changes | https://code.claude.com/docs/ja/interactive-mode | 「Claude がこれまでに行った編集と、コミットしていないその他の変更が表示されます。」 |
| 37 | Review prompt example | https://code.claude.com/docs/ja/prompt-library | 「コミットしていない変更をレビューして、コミット前に危険そうな箇所があれば指摘してください」 |
| 38 | No need to start over when the first try is wrong | https://code.claude.com/docs/ja/how-claude-code-works | 「最初の試みがうまくいかなくても、最初からやり直す必要はありません。反復して改善します。」 |
| 39 | Scope-down prompt example | https://code.claude.com/docs/ja/prompt-library | 「やりすぎです。src/forms/ のバリデーションロジックへの変更だけを残して、それ以外の編集は元に戻してください」 |
| 40 | Terminal: Esc stops; typing and Enter sends a correction without stopping, read after the running action | https://code.claude.com/docs/ja/how-claude-code-works | 「Esc を押すと、Claude をすぐに停止できます。」 / 「修正を入力して Enter キーを押すと、Claude を停止せずに指示を送れます。」 / 「それらの呼び出しが完了するとすぐに、同じターン内でメッセージを読み取り、次のステップの前に調整します。」 |
| 41 | Desktop: stop button or Esc; typing and Enter sends without stopping | https://code.claude.com/docs/ja/desktop | 「停止ボタンをクリックして即座に中断するか、修正を入力してEnterキーを押して実行中のアクションを停止せずに送信します。」 / 「Esc \| Claude の応答を停止」 |
| 42 | /rewind, or Esc twice on an empty prompt, opens the rewind menu listing your prompts | https://code.claude.com/docs/ja/checkpointing | 「/rewind を実行するか、プロンプト入力が空のときに Esc を 2 回押すと、巻き戻しメニューが開きます。」 / 「巻き戻しメニューには、セッション中に送信したプロンプトが一覧表示されます。」 |
| 43 | Three restore options | https://code.claude.com/docs/ja/checkpointing | 「Restore code and conversation：コードと会話の両方をその時点に戻します」 / 「Restore conversation：現在のコードを維持したまま、そのメッセージまで会話を巻き戻します」 / 「Restore code：会話を維持したまま、ファイルの変更を元に戻します」 |
| 44 | Files changed only by commands are not restored; use Git for long-term history | https://code.claude.com/docs/ja/checkpointing | 「Bash コマンドだけが変更したファイルは追跡されず、そのまま残ります。」 / 「永続的なバージョン履歴とコラボレーションの場合は、Git などのバージョン管理を引き続き使用して」 |
| 45 | Plan mode: reads and proposes; edits by Claude's file tools are normally blocked until approval; claude --permission-mode plan | https://code.claude.com/docs/ja/permission-modes | 「Claude はファイルを読み取り、シェルコマンドを実行して調査し、計画を作成します。Claude のファイルツールによる編集は通常、その編集または計画を承認するまでブロックされます」 / 「claude --permission-mode plan」 |
| 46 | Desktop: Plan in the mode selector | https://code.claude.com/docs/ja/desktop | 「Plan \| plan \| Claude はファイルを読み取り、コマンドを実行して探索してから、作業を開始する前にプランを提案します。」 |
| 47 | Plan approval choices and the fallback label | https://code.claude.com/docs/ja/permission-modes | 「Yes, and use auto mode: 承認して auto モードで開始します。auto モードがセッションで利用できない場合、この選択肢は Yes, auto-accept edits と表示されます。」 / 「Yes, manually approve edits: 承認し、各編集を個別にレビューします。」 / 「No, keep planning: plan モードにとどまり、変更してほしい内容を Claude に伝えます。」 |
| 48 | Ask Claude to interview you; it asks multiple-choice questions | https://code.claude.com/docs/ja/best-practices | 「代わりに Claude にインタビューしてもらいましょう」 / 「Claude は、まだ決まっていない部分について多肢選択式の質問を返してきます。」 / 「Interview me until you could write the spec」 |
| 49 | /clear for unrelated work; old context costs tokens on every later message | https://code.claude.com/docs/ja/costs | 「関連のない作業に切り替えるときは /clear を使用して新しく開始します。古いコンテキストは後続のすべてのメッセージでトークンを無駄にします。」 |
| 50 | /clear keeps the previous conversation, reopen with /resume | https://code.claude.com/docs/ja/commands | 「空のコンテキストで新しい会話を開始します。」 / 「/resume で前の会話を再開するか」 |
| 51 | claude -c continues the latest conversation in the folder; claude -r reopens a previous one | https://code.claude.com/docs/ja/quickstart | 「現在のディレクトリで最新の会話を続行する」 / 「前の会話を再開する」 |
| 52 | claude --resume opens a picker list; /resume switches inside a session | https://code.claude.com/docs/ja/sessions | 「claude --resume \| セッションピッカーを開きます」 / 「/resume \| アクティブなセッション内から別のセッションに切り替えます」 |
| 53 | /rename names the conversation | https://code.claude.com/docs/ja/commands | 「現在のセッションの名前を変更し、プロンプトバーに名前を表示します。」 |
| 54 | Desktop: + New for a new session; click a session in the sidebar to resume | https://code.claude.com/docs/ja/desktop | 「サイドバーの + New をクリックするか」 / 「サイドバーのセッションをクリックするか」 |
| 55 | CLAUDE.md: put what you keep re-explaining; read at the start of every session | https://code.claude.com/docs/ja/memory | 「CLAUDE.md を、そうでなければ何度も説明し直すことになる内容を記述する場所として扱ってください。」 / 「Claude はすべてのセッションの開始時にそれらを読みます。」 |
| 56 | /init generates a first version from the codebase | https://code.claude.com/docs/ja/best-practices | 「/init はコードベースから初期バージョンを生成します。」 |
| 57 | / shows all commands and skills | https://code.claude.com/docs/ja/quickstart | 「/ を入力してすべてのコマンドとスキルを表示する」 |
| 58 | /compact, /usage, /help descriptions | https://code.claude.com/docs/ja/commands | 「ここまでの会話を要約してコンテキストを解放します。」 / 「セッションコスト、プランの使用制限、アクティビティ統計を表示します。」 / 「ヘルプと利用可能なコマンドを表示します」 |
| 59 | Shift+Tab does not cycle modes in the desktop app | https://code.claude.com/docs/ja/desktop | 「Shift+Tabで権限モードをサイクルすることはできません。」 |
| 60 | Wrong result: missing information; add it and put project facts in CLAUDE.md | https://code.claude.com/docs/ja/best-practices | 「Claude が想定と違うものを作った、あるいは毎回のセッション開始時に同じ事実を再発見しなければならない。リポジトリを読んでも得られない情報が欠けています。」 |
| 61 | Says done but is not: usually no way to check its own work | https://code.claude.com/docs/ja/best-practices | 「通常は、自分の作業を確認する手段がなかったことが原因です。」 |
| 62 | Long conversations are compacted automatically and early detailed instructions can be lost; use CLAUDE.md | https://code.claude.com/docs/ja/how-claude-code-works | 「要約にはリクエストと主要なコードスニペットが保持されますが、会話の早い段階からの詳細な指示は失われる可能性があります。永続的なルールを CLAUDE.md に入れてください。」 |
| 63 | Japanese prompts: the Japanese prompt library is copy and paste; replace file names and numbers | https://code.claude.com/docs/ja/prompt-library | 「これは Claude Code にコピーして使用するプロンプトのライブラリです。」 / 「ファイル名や数値などの詳細を自分のものに置き換えてください。」 |
| 64 | Describe what you want in natural language | https://code.claude.com/docs/ja/quickstart | 「やりたいことを自然言語で説明します。」 |
| 65 | Desktop app works without the terminal and lets you review changes | https://code.claude.com/docs/ja/desktop-quickstart | 「ターミナルを使わずに、コンピューター上のフォルダ内のコードに対する作業を Claude に依頼し、その変更内容を自分で確認できます。」 |
| 66 | You are responsible for checking proposed code and commands before approving | https://code.claude.com/docs/ja/security | 「承認前に、提案されたコードとコマンドの安全性を確認する責任があります。」 |
| 67 | Ask Claude Code about itself; ask it to check the docs for an up-to-date answer; /powerup lessons | https://code.claude.com/docs/ja/common-workflows | 「最新のドキュメントに基づいた回答を得るには、Claude Code のドキュメントを確認するよう依頼してください。」 / 「ターミナルで /powerup を実行すると、アニメーション付きのデモを含むインタラクティブなレッスンを受けられます。」 |
| 68 | Course facts: 上手な頼み方 is lesson 15 (free), 差分ビューでコメントして直してもらう is lesson 10 (free), watchable without registering, 60 to 90 seconds each | landing/claude-code/index.html | 「第15回 上手な頼み方 無料」「第10回 差分ビューでコメントして直してもらう 無料」「1本60〜90秒」「どの講座も、約3割の回は登録しなくても無料で見られます。」 |

Left out because the docs don't confirm it: whether `/rewind` and `/clear` work the same way in the desktop app. The article describes them for the terminal only.

## Second pass

Independent re-check on 2026-12-23 (JST): every source page was downloaded again as Markdown, each quoted sentence was matched against the fresh copy with a script, and the article was read again line by line against the quotes, including commands, key names, menu labels, mode names and version numbers.

second pass: 68 claims confirmed
