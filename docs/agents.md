# Working with coding agents

This repository is set up so coding agents prove their work before they call it done. This page explains the parts, what each one guarantees, and where it stops. It grows as each part lands.

## Layers

1. **Git hooks** run for everyone, people and agents alike, on every commit and push.
2. **`npm run verify`** runs every CI check locally and records a pass.
3. **`AGENTS.md`** tells agents what done means. Claude Code reads it through `CLAUDE.md`; Codex and other agents read it directly.
4. **Skills** in `.agents/skills/` give step-by-step procedures for recurring work. They load only when a task needs them.
5. **Review**: fresh reviewers and Doistbot check a finished change against the checks in `.agents/checks/`.
6. **The end-of-turn gate** sends an agent back once when its turn changed code that `npm run verify` has not passed.

## Rules and what holds them

| Rule                                                                                                  | Held by                                                                         | Certainty                                |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------- |
| No commits on `main`                                                                                  | `pre-commit` and `commit-msg` → `.agents/scripts/branch-guard.sh`               | Enforced locally; `--no-verify` skips it |
| No pushes to `main`                                                                                   | `pre-push` → `branch-guard.sh`; the "Protect default branch" ruleset            | Enforced on GitHub                       |
| Committed files are linted and formatted                                                              | `pre-commit` (lefthook, staged files only); CI                                  | Enforced in CI                           |
| Type check passes before a commit                                                                     | `pre-commit`; CI                                                                | Enforced in CI                           |
| The package's tests pass before a push                                                                | `pre-push`; CI                                                                  | Enforced in CI                           |
| Agent tooling never ships in the npm package                                                          | `.agents/scripts/package-contents.test.ts`                                      | Enforced in CI                           |
| `npm run verify` runs what CI runs                                                                    | `.agents/scripts/lib/steps.test.ts` compares it with the pull-request workflows | Enforced in CI                           |
| Run `npm run verify` before calling work done                                                         | `AGENTS.md`                                                                     | Enforced at turn end (once); `AGENTS.md` |
| Never weaken a check to pass it                                                                       | `AGENTS.md`                                                                     | Asked                                    |
| Instructions name only files, links and scripts that exist                                            | `.agents/scripts/instructions.test.ts`                                          | Enforced in CI                           |
| Every skill says when to use it and is linked for Claude Code                                         | `.agents/scripts/instructions.test.ts`                                          | Enforced in CI                           |
| Use the matching skill for each task                                                                  | `AGENTS.md`                                                                     | Asked                                    |
| Tests meet the quality bar                                                                            | `.agents/skills/write-tests/references/test-rules.md`                           | Asked                                    |
| Review checks say what to report and what is fine, and AGENTS.md links them                           | `.agents/scripts/instructions.test.ts`                                          | Enforced in CI                           |
| A finished change gets a task review, a blast-radius review when an export changed, and a code review | `review-changes` skill                                                          | Asked                                    |
| Reviewers never edit the shared checkout                                                              | the reviewer brief; `npm run review:worktree` gives them their own              | Asked                                    |

"Enforced in CI" means a pull request cannot merge without it. A local hook alone is a speed bump: `git commit --no-verify` skips it.

## Git hooks

[Lefthook](https://github.com/evilmartians/lefthook) runs the hooks, configured in `lefthook.yml`. `npm install` installs them into `.git/hooks` through the `prepare` script (`lefthook install --reset-hooks-path`) on every install, so a hook added to `lefthook.yml` reaches existing clones. Lefthook's own `postinstall` runs only when lefthook itself is installed, and lefthook refuses to install or sync hooks while `core.hooksPath` is set locally; the reset removes that setting.

- **`pre-commit`** refuses a commit on `main`, then lints and formats the staged files (re-staging what the tools fix) and runs the type check. Unstaged changes in a partly staged file are left alone.
- **`commit-msg`** refuses a commit on `main` again. Lefthook runs no pre-commit job when nothing is staged, so without it an empty commit would get past.
- **`pre-push`** refuses a push to `main` (it checks `git push --dry-run` too), then runs `npm test`, the package's tests only. The agent tooling's tests run in CI, and in `npm run verify` when something they read changed.
- If node is not on `PATH` (some GUI git clients), both hooks still apply the branch rule, skip the checks, and say so. CI runs the same checks.
- The default branch is read from `origin/HEAD`, falling back to `main`. Pushes to `next`, the pre-release branch, are allowed: syncing it with `main` is a direct push.

The release workflow commits and pushes to `main` from GitHub Actions, and `npm ci` runs `prepare` there, which installs the hooks. The release step sets `LEFTHOOK=0`, so semantic-release's commit and push run no hooks, as before: every check already ran on the pull request. The guard also skips itself when `GITHUB_ACTIONS=true`, in case another workflow commits with the hooks on. That is the one exemption. Branch protection on GitHub is the real enforcement; the hooks only catch mistakes early.

## `npm run verify`

One command, every check the pull-request workflows run (`lint.yml`, `test.yml`): lint, format, both type checks, the build, the package's tests and the agent tooling's tests. It takes about five seconds, so it checks the whole tree rather than picking the affected tests, which would save a few seconds and add a way to miss something. The one exception is the agent tooling's tests, below.

- **Before the checks** it stops if Node is older than `package.json` requires, or if `node_modules` does not match the lockfile, transitive dependencies included (npm's own record of what it installed, `node_modules/.package-lock.json`, against `package-lock.json`). Both make checks fail, or pass, for reasons unrelated to your change.
- **Only docs changed** since the branch left `main`: it runs only the format check, since `oxfmt` formats Markdown and JSON too, and records nothing. The agent instructions (`AGENTS.md`, `CODEBASE.md`, `docs/agents.md`, `.agents/`) count as code, since a test checks every reference in them, and so do the extension templates, Markdown included: they ship in the package and are copied into every new extension. Deleting or renaming a doc counts as code too, since the agent docs may name it; adding one after a pass means running verify again.
- **Only CI files changed** (Renovate, `.github/` config other than workflows): it runs only the format check and says CI is the only other check for them. Every workflow counts as code, since a local test compares verify with the two above and checks no other workflow runs commands on pull requests.
- **The agent tooling's tests** (`npm run test:agents`) run when something they read changed since the branch left `main`: `.agents/`, `vitest.agents.config.ts`, the agent instructions, the hook configs (`.claude/`, `.codex/`, `lefthook.yml`, and any Cursor hooks file, which a test forbids), the workflows, `package.json`, the lockfile (which pins the lefthook the hook tests install), and the test helpers the `write-tests` skill names (`src/testing/`, `src/test-support/`). They also run when a file was deleted or renamed, since `instructions.test.ts` checks that every path the agent instructions name still exists, and when nothing changed, since verify then checks the whole tree. Otherwise verify says it skipped them, and CI runs them on every pull request. The list is `onlyWhenChanged` on the step in `.agents/scripts/lib/steps.ts`.
- **Order:** lint, format, both type checks and the build start together. The package's tests wait for the build: `src/testing/subpath.test.ts` imports the built `./testing` entry from `dist/` when it exists, as it does in CI. The agent tooling's tests wait for the package's: two vitest runs side by side slow each other down enough for the hook tests to time out.
- **`CI=true`** is set for the build and the tests, as GitHub Actions sets it. Variables that change what the code under test does (`GH_TOKEN`, `GITHUB_TOKEN`, `BROWSER`, `DISPLAY`, `WAYLAND_DISPLAY`, `FORCE_COLOR`) are removed, with a note, since CI never sets them. A real GitHub token never reaches the tests.
- **Output:** one line per step. A failing step prints the last 30 lines of its log and the log's path under `.tmp/agents/logs/`.
- **The record:** after a full pass it writes a content hash of every file local checks read (not docs, not CI-only files) to `.tmp/agents/verified.json`. A run that fails, or sees files change while it runs, deletes it. The end-of-turn gate reads it.
- **Platforms:** macOS, Linux and WSL. Like the git hooks, it assumes a POSIX shell and runs npm's POSIX launchers in `node_modules/.bin`; on native Windows, run it in WSL.
- **What it cannot see:** the CLIs that depend on this package, the real OS keyring and a real browser OAuth flow, and the other Node version CI tests on. It prints these after every pass.

If a pull-request workflow gains a step, `.agents/scripts/lib/steps.test.ts` fails until verify gains it too, or says why it can't.

## The end-of-turn gate

Every agent's hooks call one script, `.agents/scripts/guard.ts`, so the agents can't drift apart.

- **Turn start** (you send a message): it hashes every file in the checkout, untracked ones included, into `.tmp/agents/turns/`.
- **Turn end** (the agent stops): it compares the tree with the turn's start and with the last `npm run verify` pass. If the turn changed code and verify has not passed on exactly this tree, it sends the agent back once, naming the files. The second time, it lets the agent stop and shows you a note.
- **Passes without a word:** turns that changed nothing, changed only docs, or undid their edits.
- **"Once"** is deliberate: an agent can stop on purpose and say what is unfinished.

| Agent       | Wiring                                                                                                                | Known limits                                                                                                                                                  |
| ----------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code | `.claude/settings.json`: `UserPromptSubmit` and `Stop`                                                                | `hook-wiring.test.ts` runs the exact commands. Not yet seen sending a real session back.                                                                      |
| Codex       | `.codex/hooks.json`: `UserPromptSubmit` and `Stop`                                                                    | Runs only in a trusted project, after each person reviews the hooks in `/hooks`. Some versions run no project hooks in a linked worktree. Not yet tried here. |
| Cursor      | Runs the Claude Code hooks itself; the command falls back to the git root if Cursor does not set `CLAUDE_PROJECT_DIR` | No Cursor hooks file: a second one would run every hook twice. A test keeps it out. Not yet tried here.                                                       |

**Other limits:**

- Two sessions in one checkout share its files, so each may be told about the other's edits. Use a worktree per session.
- If the branch's code is back to what `main` has (an undo, a stash, a switch), the turn passes: CI already checked that code.

**Fails open, visibly:** a broken guard, bad input or a checkout without the script lets the turn end and says why in a message. `DISABLE_AGENT_GUARD=1` in the agent's environment turns the gate off for you.

## Skills

Each skill is a short procedure with a check at the end of every step. Agents load one when the task matches its description.

| Skill            | For                                       | Ends with                                                                                     |
| ---------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------- |
| `verify`         | Any change about to be called done        | `npm run verify`, proof matched to the change, an evidence report                             |
| `fix-bug`        | Something broken                          | A test that failed on the symptom, the root cause, undo/restore                               |
| `build-feature`  | A new module, export, option or behaviour | Decisions settled up front, test-first slices, a "touches X" map                              |
| `refactor`       | Structure changes, behaviour unchanged    | Pinned tests, no changed test inputs or assertions                                            |
| `write-tests`    | Writing or changing tests                 | Tests that failed once, meeting the test rules                                                |
| `learn`          | A correction from you                     | A type, lint rule, test or script check that catches the mistake                              |
| `review-changes` | A change you say is ready                 | Task, blast-radius and code reviews; each finding fixed, dismissed with evidence or left open |

The evidence report rates each claim: **said**, **cited** (a line), **traced** (followed the code), **ran** (a test or command executed it), **seen** (in a CLI built against the change). "Fixed" or "safe" needs **ran**. Anything less is listed under "Not verified".

The test rules were measured against this repository's tests first, so they accept the patterns that are fine here: `.not.toHaveBeenCalled()` for short-circuits, `toBeDefined()` as a guard, real temp directories and child processes, and short real waits for concurrency tests. There are no snapshot tests or fake timers, and the rules keep it that way.

## Review

When you say a change is ready, the agent runs `review-changes`:

- **Task review:** a fresh subagent gets your request in your words, what done means and the decisions made, never the author's reasoning. It looks for what is missing or unrequested. Doistbot can't do this, since it never sees the task.
- **Blast-radius review:** when anything exported changes (`src/index.ts`, a subpath barrel, `src/testing/`), or the templates, peer dependencies, Node engine or build config. It names the one fact that makes the change safe for the CLIs that depend on this package, and proves it by running code: a build packed with `npm pack`, installed in one of them, with its `npm run verify`.
- **Code review:** Doistbot locally (`doistbot review --json`, or `--base <branch below>` in a stack) when version 1.0.12+ is installed and `doistbot doctor` passes. Otherwise one subagent per check in `.agents/checks/`. Doistbot reads `AGENTS.md` and its links, so the checks apply to its pull request reviews too.

Findings are fixed, dismissed with evidence (a line or a test run, never an argument), or left open for you. Reviewers that need to run code get their own worktree from `npm run review:worktree -- <dir>`; the shared one stays read-only.

The checks cover tests, architecture, security, privacy, the public API and evidence. The public API check holds what the CLIs rely on: export names, signatures, error codes, peer dependencies, the Node engine, and what extensions receive. Two kinds Todoist uses elsewhere don't apply here: there are no translations and no database migrations.

A review costs several agent runs, so it runs when you ask, not on every change. A Doistbot run with a failed provider (`providerFailures`) is partial; the agent should say so.

## How to ask an agent

Give it:

- **the goal**, in a sentence;
- **a done check** that can pass or fail ("`formatNdjson` names the index of an item it can't serialise");
- **the proof you want** (a failing test first, a build tried in one of the CLIs);
- **facts you know** and **real constraints** (a deadline, an export that must not change).

Leave out the method and your theory of the cause. For a vague report, ask the agent to restate it first. Start a new session for unrelated work.

| To start…  | Say                                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| a bug fix  | "Fix: <symptom>. Call: <function and arguments>. Expected: <x>." (`fix-bug`)                                       |
| a feature  | "Add <behaviour>. Done when <check>." (`build-feature`)                                                            |
| a refactor | "Refactor <area> so <what gets easier>." (`refactor`)                                                              |
| a review   | "Ready for a PR." (`review-changes`)                                                                               |
| a release  | "Ready to release." Check the PR title type: `feat:`, `fix:`, `perf:` and breaking changes publish; others do not. |

Your part: answer the decision questions, and read the evidence report, especially "Not verified".

## Where the tooling lives

- `.agents/scripts/` holds scripts and their tests, next to the skills and review checks. It never ships: `package.json#files` lists only `dist`, `templates` and `CHANGELOG.md`, and `.agents/scripts/package-contents.test.ts` checks the packed tarball.
- Skills live in `.agents/skills/`, where Codex reads them. Claude Code reads them through the symlinks in `.claude/skills/`; a test keeps the two in step.
- The tooling runs straight from TypeScript with Node's type stripping, so it only uses erasable syntax (`.agents/scripts/tsconfig.json` enforces this). `npm run type-check` covers it, and `npm run check` lints it.
- Their tests run apart from the package's. `npm test` runs only what ships, and publishing runs it (`prepublishOnly`), so a slow tooling test can never hold up a release. `npm run test:agents` (`vitest.agents.config.ts`) runs the tooling's tests. CI (`test.yml`) runs both suites on every pull request and on every push to `main` and `next`, apart from the release, and `npm run verify` runs the tooling's tests when something they read changed.
- The tooling's tests copy the tools into throwaway git repositories and never touch your checkout. Both vitest configs clear the variables git exports to hooks, since tests in both suites run git and `npm test` runs inside `pre-push`.

## Releases

semantic-release publishes from `main` on every merge, and a pre-release from `next`. The squash-merged PR title decides whether anything ships: `feat:`, `fix:`, `perf:` and any breaking change (`!`) release; `chore:`, `ci:`, `docs:`, `test:` and `refactor:` do not. Changes to the agent tooling use `chore:` or `ci:`, so they never publish a new version. No path filter is needed.

## What fails open

- No node on `PATH` in a GUI client: the hooks skip lint, the type check and the tests, with a message. The branch rule still applies.
- `git commit --no-verify`: every local hook is skipped. CI and branch protection still apply.
- The end-of-turn gate: any error lets the turn end, with a message saying why. `DISABLE_AGENT_GUARD=1` turns it off.
- Worktrees share the hooks in `.git/hooks`, so the branch rule works in a new worktree at once. Lint, format, types and tests need `npm ci` in that worktree first. Without the lefthook binary anywhere the hooks look, they print "Can't find lefthook in PATH" and let the commit through.
