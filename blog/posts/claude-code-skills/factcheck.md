# Fact check: claude-code-skills (2027-01-01 JST)

All sources were fetched on 2027-01-01 (JST). Quotes are the pages' own sentences with links and formatting marks removed.

| # | Claim in the article | Source | Backing text in the source |
| --- | --- | --- | --- |
| 1 | A skill is a folder with a SKILL.md file; it can also hold supporting files | https://code.claude.com/docs/ja/claude-directory | 「各スキルは、SKILL.md ファイルと必要なサポートファイルを含むフォルダです。」 |
| 2 | Skills replace pasting the same steps into the chat | https://code.claude.com/docs/ja/skills | 「同じ指示、チェックリスト、または複数ステップの手順をチャットに何度も貼り付けている場合」 / 「スキルを作成してください。」 |
| 3 | Two ways to invoke: Claude uses it when relevant, or you type /skill-name | https://code.claude.com/docs/ja/skills | 「Claude は関連する場合にスキルを使用します。ユーザーが /skill-name で直接呼び出すこともできます。」 |
| 4 | The body loads only when the skill is used, unlike CLAUDE.md | https://code.claude.com/docs/ja/skills | 「CLAUDE.md のコンテンツとは異なり、スキルの本体は使用される場合にのみ読み込まれるため」 |
| 5 | Comparison table CLAUDE.md vs skill: when it loads, whether /name works, best use | https://code.claude.com/docs/ja/features-overview | 「\| 読み込み \| すべてのセッションで自動的に \| オンデマンド \|」 / 「\| ワークフローをトリガーできるか \| いいえ \| はい、/<name> で \|」 / 「\| 最適な用途 \| 「常に X を行う」ルール \| 参考資料、呼び出し可能なワークフロー \|」 |
| 6 | Until a skill is used Claude sees only its name and description; long steps do not burden unrelated work | https://code.claude.com/docs/ja/best-practices | 「Claude はすべてのセッションで名前と説明を目にしますが、ファイル全体を読むのはタスクで必要になったときだけです。」 / 「CLAUDE.md に入れた場合のように無関係なバグ修正の負担になることはありません。」 |
| 7 | Make a skill the third time you paste the same procedure | https://code.claude.com/docs/ja/features-overview | 「同じプレイブックや複数ステップの手順をチャットに貼り付けるのが 3 回目になった \| スキルとしてまとめる」 |
| 8 | Project skill path .claude/skills/<name>/SKILL.md; committing shares it with the team | https://code.claude.com/docs/ja/skills | 「\| プロジェクト \| .claude/skills/<skill-name>/SKILL.md \|」 / 「コミットすればチームも利用できます」 |
| 9 | Personal skill path ~/.claude/skills/<name>/SKILL.md, for all projects on this machine | https://code.claude.com/docs/ja/skills | 「\| 個人 \| ~/.claude/skills/<skill-name>/SKILL.md \| このマシン上のすべてのプロジェクト」 |
| 10 | The folder name, or the frontmatter name if set, becomes the command | https://code.claude.com/docs/ja/skills | 「ディレクトリ名、またはフロントマターの name を設定した場合はそれが、入力するコマンドになり」 |
| 11 | The skill authoring guide limits name to lowercase letters, numbers and hyphens | https://platform.claude.com/docs/ja/agents-and-tools/agent-skills/best-practices | 「小文字、数字、ハイフンのみを含むこと」 |
| 12 | You can ask Claude to create a skill (the article's prompt follows the official one's wording) | https://code.claude.com/docs/ja/prompt-library | 「を作成する /precommit スキルを作成してください」 |
| 13 | SKILL.md has two parts: frontmatter between --- and the instructions Claude follows | https://code.claude.com/docs/ja/skills | 「このファイルには 2 つの部分があります。Claude がスキルをいつ使用するかを指定する --- マーカー間の YAML frontmatter と、スキルが実行されるときに Claude が従う指示を含む markdown コンテンツです。」 |
| 14 | description decides when Claude uses the skill; it is the recommended field | https://code.claude.com/docs/ja/skills | 「Claude はこれを使ってスキルを適用するタイミングを判断します。」 |
| 15 | The opening --- must be the first line of the file or the settings are not read | https://code.claude.com/docs/ja/skills | 「Claude Code がフロントマターを読み取るのは、開始の --- がファイルの最初の行である場合のみです。」 |
| 16 | Keep the body short: loaded content stays in context and every line costs tokens | https://code.claude.com/docs/ja/skills | 「本文自体は簡潔にしてください。スキルが読み込まれると、そのコンテンツはターンをまたいでコンテキストに残るため、すべての行が繰り返し発生するトークンコストになります。」 |
| 17 | Test both ways: ask in words that match the description, and call it by name | https://code.claude.com/docs/ja/skills | 「説明に一致する内容を質問して Claude に自動的に呼び出させます。」 / 「またはスキル名で直接呼び出します。」 |
| 18 | Test in a new conversation, because leftover context hides gaps in the instructions | https://code.claude.com/docs/ja/skills | 「新しいセッションが重要なのは、スキルの作成時に残されたコンテキストが、書かれた指示のギャップをマスクするためです。」 |
| 19 | Desktop app: type / or click + and choose Slash commands to list the available skills | https://code.claude.com/docs/ja/desktop | 「プロンプトボックスに / と入力するか、+ ボタンをクリックして Slash commands を選択すると、利用可能なものを一覧できます。」 |
| 20 | Terminal: /skills lists the available skills | https://code.claude.com/docs/ja/commands | 「\| /skills \| 利用可能なスキルを一覧表示します。」 |
| 21 | Put the name at the start of the message to run it; elsewhere it only gives permission | https://code.claude.com/docs/ja/skills | 「スキルを直接実行するには、メッセージの先頭にその名前を置きます。プレーンテキストの後に置いた場合、名前は Claude にスキルを実行する権限を与えますが、スキルを実行はしません。」 |
| 22 | Workflows you keep adjusting by hand are skills that need an update | https://code.claude.com/docs/ja/features-overview | 「手作業で何度も調整しているワークフローは、改訂が必要なスキルです。」 |
| 23 | Saved changes apply in the current session | https://code.claude.com/docs/ja/skills | 「でスキルを追加、編集、削除すると、Claude Code は現在のセッション内で変更を反映します。」 |
| 24 | Calling the skill again brings in the changed content | https://code.claude.com/docs/ja/skills | 「レンダリングされたコンテンツが異なる場合、Claude Code は完全なコンテンツを再度追加します。」 |
| 25 | If a new skill does not appear, run /reload-skills | https://code.claude.com/docs/ja/skills | 「新しいスキルが表示されない場合は、/reload-skills を実行してください。」 |
| 26 | A vague description makes Claude pick the wrong skill or miss a useful one | https://code.claude.com/docs/ja/features-overview | 「説明が曖昧または重複している場合、Claude は間違ったスキルをロードするか、役立つスキルを見落とす可能性があります。」 |
| 27 | Write what the skill does and when to use it | https://platform.claude.com/docs/ja/agents-and-tools/agent-skills/best-practices | 「Skillが何をするのかと、いつ使用するのかの両方を含める必要があります。」 |
| 28 | Vague example: the article's 「書類作りを手伝う」 mirrors the official bad example | https://platform.claude.com/docs/ja/agents-and-tools/agent-skills/best-practices | 「description: Helps with documents」 |
| 29 | Put the main use first; the listing cuts text at 1,536 characters | https://code.claude.com/docs/ja/skills | 「主要なユースケースを先頭に記述してください。」 / 「合わせたテキストが 1,536 文字で切り詰められます。」 |
| 30 | Keep a skill to one workflow | https://support.claude.com/ja/articles/12512198 | 「すべてを行おうとするのではなく、1つのワークフローに焦点を当てている」 |
| 31 | On Windows ~/.claude is %USERPROFILE%\.claude | https://code.claude.com/docs/ja/claude-directory | 「%USERPROFILE%\.claude」 |
| 32 | Same name in both places: the personal skill runs | https://code.claude.com/docs/ja/skills | 「~/.claude/skills/ とプロジェクトの .claude/skills/ の両方に deploy がある場合、/deploy は個人のものを実行します」 |
| 33 | Cloud sessions and Cowork do not read ~/.claude/skills/ | https://code.claude.com/docs/ja/skills | 「マシン上の ~/.claude/skills/ を読み込みません。」 |
| 34 | For cloud sessions, commit the skill to .claude/skills/ or enable it in the claude.ai account | https://code.claude.com/docs/ja/skills | 「クラウドセッションでは、代わりにスキルをリポジトリの .claude/skills/ にコミットすることもできます。」 / 「claude.ai アカウントでスキルを有効にします。」 |
| 35 | By default both you and Claude can invoke a skill | https://code.claude.com/docs/ja/skills | 「デフォルトでは、ユーザーと Claude の両方があらゆるスキルを呼び出せます。」 |
| 36 | disable-model-invocation: true stops Claude from starting it by itself; for actions such as sending messages or deploying | https://code.claude.com/docs/ja/skills | 「disable-model-invocation: true：Claude は自らスキルを呼び出せません。/commit、/deploy、/send-slack-message など、副作用のあるワークフローや、タイミングを制御したいワークフローに使用します。」 |
| 37 | Instructions in a skill are requests, not guarantees; put must-hold rules in a hook | https://code.claude.com/docs/ja/features-overview | 「CLAUDE.md やスキルに書かれた「.env は決して編集しない」といった指示は要望であり、保証ではありません。」 / 「ルールを毎回必ず守らせる必要がある場合は、プロンプトの指示ではなくフックにします。」 |
| 38 | Hooks run at fixed lifecycle events | https://code.claude.com/docs/ja/features-overview | 「Claude Code は、フックをライフサイクルイベントで実行し」 |
| 39 | $ARGUMENTS is replaced by what follows the skill name | https://code.claude.com/docs/ja/skills | 「$ARGUMENTS プレースホルダーは、スキル名の後に続く内容に置き換えられます。」 |
| 40 | Troubleshooting: ask What skills are available?, check the description's words, call /skill-name | https://code.claude.com/docs/ja/skills | 「説明にユーザーが自然に言うキーワードが含まれているか確認してください」 / 「スキルが What skills are available? に表示されているか確認してください」 / 「/skill-name で直接呼び出してください」 |
| 41 | Broken frontmatter: /skill-name still works but Claude cannot match the description | https://code.claude.com/docs/ja/skills | 「Claude Code はスキル本体を空のメタデータで読み込むため、/skill-name は機能しますが Claude は description と照合できません。」 |
| 42 | claude plugin validate .claude/skills finds files whose frontmatter does not parse; v2.1.233 or later | https://code.claude.com/docs/ja/skills | 「プロジェクトスキルの場合は claude plugin validate .claude/skills」 / 「Claude Code v2.1.233 以降が必要です。」 |
| 43 | Used too often: make the description more specific or add disable-model-invocation: true | https://code.claude.com/docs/ja/skills | 「説明をより具体的にしてください」 / 「手動呼び出しのみが必要な場合は disable-model-invocation: true を追加してください」 |
| 44 | After a summary only the start of a skill may remain; call it again and keep key instructions near the top | https://code.claude.com/docs/ja/skills | 「スキルを再度呼び出してコンテンツを復元してください。」 / 「呼び出されたスキルの開始部分のみを保持できます。そのため、最も重要な指示を SKILL.md の上部に配置してください。」 |
| 45 | Claude Code ships with bundled skills, called with / and the name | https://code.claude.com/docs/ja/skills | 「Claude Code には、/doctor、/code-review、/batch、/debug、/loop、/claude-api などのバンドルされたスキルが含まれています。」 / 「バンドルされたスキルを呼び出すには、/ の後にスキル名を入力します。」 |
| 46 | /doctor diagnoses the installation and settings and proposes fixes | https://code.claude.com/docs/ja/commands | 「インストール、設定、拡張機能、CLAUDE.md の問題を診断し、確認後に Claude が適用する修正を提案する」 |
| 47 | /code-review checks the current diff for bugs | https://code.claude.com/docs/ja/commands | 「現在の差分、または渡す PR 番号、ブランチ、またはパスを正確性バグについてレビューします。」 |
| 48 | /verify runs the app and checks that a change does what was intended | https://code.claude.com/docs/ja/commands | 「プロジェクトのアプリをビルド、実行し、結果を観察することで、コード変更が意図どおりに動作することを確認します。」 |
| 49 | Skills can contain runnable code; a malicious one can leak data | https://platform.claude.com/docs/ja/agents-and-tools/agent-skills/overview | 「悪意のあるSkillがデータの流出、不正なシステムアクセス、またはその他のセキュリティリスクにつながる可能性があります。」 / 「Skillsは指示とコードを通じてClaudeに新しい機能を与えますが」 |
| 50 | Use only skills you made or got from Anthropic; otherwise check every file | https://platform.claude.com/docs/ja/agents-and-tools/agent-skills/overview | 「Skillsは信頼できるソース、つまり自分で作成したもの、またはAnthropicから入手したものだけを使用してください。」 / 「Skillにバンドルされているすべてのファイル（SKILL.md、スクリプト、画像、その他のリソース）を確認してください。」 |
| 51 | allowed-tools lets Claude use the listed tools without asking; check it in other people's skills | https://code.claude.com/docs/ja/skills | 「そのスキルの allowed-tools フィールドにより、Claude はユーザーに承認を求めることなく、リストされたツールを使用できます。」 / 「チェックインされているスキルの allowed-tools を確認してください。」 |
| 52 | Do not write API keys or passwords in a skill | https://support.claude.com/ja/articles/12512198 | 「機密情報（APIキー、パスワード）をハードコードしないでください。」 |
| 53 | Always-on rules go in CLAUDE.md, occasional reference and workflows in skills | https://code.claude.com/docs/ja/features-overview | 「Claude が常に知っておくべきこと」 / 「Claude が時々必要とする参考資料」 |
| 54 | Custom commands were merged into skills; old files keep working; skills are recommended for new ones | https://code.claude.com/docs/ja/skills | 「カスタムコマンドはスキルにマージされました。 既存の .claude/commands/ ファイルは引き続き機能します。」 / 「新規作成にはスキルを使うことをお勧めします。」 |
| 55 | A skill can be as simple as a few lines of instructions, so no programming is needed | https://support.claude.com/ja/articles/12512198 | 「スキルは数行の指示のようにシンプルなものから」 |
| 56 | Skills enabled in the claude.ai account load in Claude Code; terminal sync needs v2.1.273 | https://code.claude.com/docs/ja/skills | 「ターミナルセッションでの同期には Claude Code v2.1.273 以降が必要です。」 / 「Claude Code は、claude.ai アカウントでサインインしたセッションでスキルを同期します。」 |
| 57 | Skills enabled in the claude.ai account also load in the desktop app's local sessions | https://code.claude.com/docs/ja/desktop | 「ローカルセッションとクラウドセッションは、claude.ai アカウントで有効になっているスキルも読み込みます。」 |
| 58 | Delete a personal or project skill by deleting its folder | https://code.claude.com/docs/ja/skills | 「個人またはプロジェクトのスキル：スキルのディレクトリ ~/.claude/skills/<skill-name>/ または .claude/skills/<skill-name>/ を削除します。」 |
| 59 | Course facts: 自分仕様にする lesson 2 is 自分のスキルを作る, 1分30秒, free, no registration; the course also covers hooks and permissions | landing/claude-code/index.html | 「第2回・1分30秒」 / 「自分のスキルを作る」 / 「「自分仕様にする」は第1・2・7回」 / 「登録しなくても見られます」 / 「フックで自動化する」 / 「権限のルールを決める」 |

The weekly-report and send-report skills, the example prompts and the `$ARGUMENTS` line were written for this article. The weekly-report SKILL.md passed `claude plugin validate .claude/skills` in Claude Code v2.1.358, and Claude Code listed it as an available skill. It was not run to the end with a model, so the article does not say what the output looks like.

Left out on purpose: official pages disagree about the `name` field. The Claude Code docs call every field optional, the Platform docs require lowercase letters, numbers and hyphens, and the help center shows a name with spaces. The article only says what the authoring guide asks for. No official page says outright that `description` may be written in Japanese for Claude Code, so the article makes no claim about it and simply uses Japanese examples.

## Second pass

Re-check on 2027-01-01 (JST) after the text was edited: every source page was downloaded again and each quoted sentence was matched against the fresh copy with a script. The article was then read again line by line against the quotes, including commands, file paths, menu labels, version numbers and course facts. Two sentences were softened to match the docs (a vague description "may" be missed, leftover context makes gaps "harder" to notice).

second pass: 59 claims confirmed
