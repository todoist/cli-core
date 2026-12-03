# Contributing

## Setup

```bash
npm install
```

This installs dependencies and registers lefthook git hooks through the `prepare` script: commits and pushes to `main` are refused, pre-commit lints, formats and type-checks, pre-push runs `npm test`, the package's tests only. The agent tooling's tests run in CI, and in `npm run verify` when something they read changed.

## Scripts

- `npm run build` — compile TypeScript to `dist/`
- `npm run dev` — watch-mode build
- `npm test`: run the package's tests, which publishing also runs
- `npm run test:agents`: run the agent tooling's tests (`.agents/scripts`), for changes to the tooling
- `npm run type-check` — typecheck without emit
- `npm run check` — oxlint + oxfmt --check
- `npm run fix` — oxlint --fix + oxfmt
- `npm run verify` — every check CI runs (lint, format, types, build, tests) in about five seconds; run it before opening a PR

## Commit messages

Conventional Commits are required — semantic-release uses them to determine version bumps. Examples:

- `feat: add token store interface`
- `fix(auth): handle missing keyring`
- `chore: bump deps`

PR titles are validated against the same convention.

## Releases

Pushes to `main` trigger semantic-release via GitHub Actions, which publishes to npm with provenance and updates `CHANGELOG.md`.
