<!--
Write this for a teammate who has never worked on this part of cli-core.
Explain it the way you would if they sat next to you: plain words, short
sentences, and any project term explained the first time you use it.

The diff already shows how the code changed, so don't repeat it. In TL;DR, Why
and What changes, don't name internal files, functions, types or modules.
Explain why the PR exists and what changes in behaviour: what the exports, their
options and their errors do for the CLIs built on this package, and what the
people, scripts and agents running those CLIs then see. Exports, options and
error codes are what the CLIs write, so name them when they help. A refactor may
name the symbol it moves or renames when that is the point of the PR.

This repository is public. Don't link internal threads, documents or private
repositories, and don't paste real user data or tokens.

If the description doesn't fit on one screen, cut it or link to the issue. Omit
sections that don't apply, with their headings and placeholders. Remove all
instructional HTML comments from the final PR description.

The PR title becomes the squash commit and sets the release: `feat:` is a minor,
`fix:` and `perf:` a patch, and `!` (as in `feat!:`) a major. Other types don't
release.
-->

## ⚡ TL;DR

<!-- One or two sentences a reviewer can read in a few seconds. Don't repeat them in Why. -->

## 🤔 Why

<!--
What problem does this solve, or which feature is it part of? What happens today
without it? Ground it in the issue, the request or a measurement; don't invent a
problem. If a number helps, show it, and say how you measured it.
-->

## 🛠 What changes

<!--
Describe what changes in behaviour, not in the code. A before/after run of a
command in one of the CLIs, in plain and `--json` output, often says more than
paragraphs. For a change to a flow, use a before/after Mermaid diagram.

Name the CLIs the change reaches, and the extensions it affects when it changes
what extensions receive or the scaffold templates.

If the CLIs or their extensions must change anything, such as an export, an
option, an error code, an environment variable extensions receive, a peer
dependency range or the Node version, say what they change and mark the title
with `!`.

Add only if relevant, one sentence each: a trade-off, a known gap.

If the PR is part of a stack, describe only what it adds on top of the PR below it.
-->

## 🔗 Reference

<!-- GitHub issues (Closes #...) and related PRs, including the CLI PRs that pick up the change. -->

## 🧪 Test plan

<!--
Steps a reviewer can run, with checkboxes for what to check. Pack this branch
with `npm run build && npm pack`, install the tarball in one of the CLIs
(`npm install --no-save <tarball>`), then build it and run the changed command
with `node dist/index.js <command>`. Say which CLI. Don't list this repo's
`npm run verify` or other checks its CI runs.

End with a "Not verified:" line for anything you couldn't check, such as the
other CLIs, the real keyring or OAuth flow, output in a real terminal, or the
other Node version CI tests on. If manual testing doesn't apply, replace the
steps with a brief reason, e.g. "Not applicable: this PR only changes tests;
green CI is enough."

Example:
1. Pack this branch, install the tarball in todoist-cli and run `npm run build` there.
    - [ ] Its `npm run verify` passes.
    - [ ] `node dist/index.js today --json` prints the same output as before.
-->
