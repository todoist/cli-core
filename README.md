# @todoist/cli-core

Shared core utilities for Todoist CLI projects ([todoist-cli](https://github.com/todoist/todoist-cli), [twist-cli](https://github.com/todoist/twist-cli), [outline-cli](https://github.com/todoist/outline-cli), [comms-cli](https://github.com/todoist/comms-cli)).

TypeScript, ESM-only, Node ≥ 24, npm ≥ 11.

## Install

```bash
npm install @todoist/cli-core
```

Previously published as `@doist/cli-core`, which no longer receives updates. To switch, replace `@doist/cli-core` with `@todoist/cli-core` in your dependencies and imports.

## What's in it

| Module                 | Key exports                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Purpose                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auth` (subpath)       | `attachLoginCommand`, `attachLogoutCommand`, `attachStatusCommand`, `attachTokenViewCommand`, `attachRefreshTokenViewCommand`, `attachAccountListCommand`, `attachAccountUseCommand`, `attachAccountCurrentCommand`, `attachAccountRemoveCommand`, `runOAuthFlow`, `refreshAccessToken`, `createPkceProvider`, `createDcrProvider`, `createSecureStore`, `createKeyringTokenStore`, `migrateLegacyAuth`, `persistBundle`, `bundleFromExchange`, PKCE helpers, `AuthProvider` / `TokenStore` / `TokenBundle` / `SetBundleOptions` / `ActiveBundleSnapshot` / `RefreshInput` / `RefreshHandshake` / `RefreshHandshakeContext` / `TokenRefreshOptions` / `AccountRef` / `ClearedAccount` / `SecureStore` / `UserRecordStore` / `CredentialStore` types, `AttachLogoutRevokeContext` / `AttachAccountListContext` / `AttachAccountCurrentContext` / `AttachAccountRemoveContext` | OAuth runtime plus the Commander attachers for `<cli> [auth] login` / `logout` / `status` / `token` / `refresh-token view` and `<cli> account list` / `use` / `current` / `remove`. `attachLogoutCommand` accepts an optional `revokeToken` hook for best-effort server-side token revocation. Ships the standard public-client PKCE flow (`createPkceProvider`, with optional RFC 8707 resource indicators and client ID metadata document client IDs), the RFC 7591 Dynamic Client Registration flow (`createDcrProvider`, with optional RFC 8707 resource indicators, refresh-token support, and `loadClient`/`saveClient` client caching), a thin cross-platform OS-keyring wrapper (`createSecureStore`), and a multi-account keyring-backed `TokenStore` (`createKeyringTokenStore`) with strict system, explicit plaintext, and fallback storage policies. The store contract supports an optional `setBundle(account, bundle)` write method (required on `KeyringTokenStore`) so consumers that need refresh-token persistence can opt in via `TokenBundle`; `active()` stays narrow (access token + account only) so callers that don't need refresh state don't pay extra keyring IPC. `AuthProvider` and `TokenStore` remain the escape hatches for fully bespoke backends (device code, magic-link, …). `logout` / `status` / `token` / `refresh-token view` always attach `--user <ref>` and thread the parsed ref to the matching store read (`store.active(ref)`, `store.activeBundle(ref)`, or `store.clear(ref)`). `status` and `token` take an optional `refresh` (`TokenRefreshOptions`) so an expiring access token is rotated through `refreshAccessToken` before it is probed or printed. `commander` (when using the attachers), `open` (browser launch), `@napi-rs/keyring` (when using `createSecureStore` or the keyring `TokenStore`), and `oauth4webapi` (when a consumer opts into silent refresh or uses `createDcrProvider`) are optional peer/optional deps. |
| `command-token`        | `findCommandToken`, `needsExtensionLookup`, `CommandToken`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Find which argv entry names the command without parsing the rest, stepping over value-taking root flags (`--user`, `--progress-jsonl` by default), and decide whether an invocation needs the installed extensions looked up at all.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `commands` (subpath)   | `registerChangelogCommand`, `registerUpdateCommand` (+ semver helpers)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Commander wiring for cli-core's standard commands (e.g. `<cli> changelog`, `<cli> update`, `<cli> update switch`). **Requires** `commander` as an optional peer-dep.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `config`               | `getConfigPath`, `readConfig`, `readConfigStrict`, `writeConfig`, `updateConfig`, `CoreConfig`, `UpdateChannel`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Read / write a per-CLI JSON config file with typed error codes; `CoreConfig` is the shape of fields cli-core itself owns (extend it for per-CLI fields).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `confirmation`         | `requireConfirmation`, `previewUnlessConfirmed`, `printDryRun`, `ConfirmationOptions`, `ConfirmationPreview`, `ConfirmationErrorCode`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `empty`                | `printEmpty`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Print an empty-state message gated on `--json` / `--ndjson` / `--ids-only` so machine consumers never see human strings on stdout.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `errors`               | `CliError`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Typed CLI error class with `code` and exit-code mapping.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `extensions` (subpath) | `createExtensionManager`, `registerExtensionCommands`, `registerExtensionGroup`, `registerExtensionPassThrough`, `createExtension`, `listTemplates`, `defaultTemplatesDir`, `satisfiesRange`, `findManifestProblems`, `mapWithConcurrency`, `ExtensionManagerOptions` / `ExtensionManager` / `Extension` / `ExtensionListing` / `ExtensionCommands` / `ExtensionErrorCode` types                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | A `gh`-style extension system for any CLI: discover `<bin>-*` directories under the data dir, install from GitHub releases, git clones or local paths, upgrade, remove, scaffold from shipped templates, and dispatch `<bin> <name> …` to the executable with the `<PREFIX>_*` environment contract. **Requires** `commander` and `zod` as optional peer-deps.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `global-args`          | `parseGlobalArgs`, `stripUserFlag`, `createGlobalArgsStore`, `createAccessibleGate`, `createSpinnerGate`, `getProgressJsonlPath`, `isProgressJsonlEnabled`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Parse well-known global flags (`--json`, `--ndjson`, `--ids-only`, `--quiet`, `--verbose`, `--accessible`, `--no-spinner`, `--progress-jsonl`, `--user <ref>`) and derive predicates from them. `stripUserFlag` removes `--user` tokens from argv so the cleaned array can be forwarded to Commander when the flag has no root-program attachment.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `ids`                  | `formatIds`, `outputIds`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Format or emit one stable string or numeric ID per line. Empty results stay silent; optional pagination notices go to stderr.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `json`                 | `formatJson`, `formatNdjson`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Stable JSON / newline-delimited JSON formatting for stdout.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `markdown` (subpath)   | `preloadMarkdown`, `renderMarkdown`, `TerminalRendererOptions`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Lazy-init terminal markdown renderer. **Requires** `marked` and `marked-terminal-renderer` as peer-deps — install only if your CLI uses this subpath.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `options`              | `OUTPUT_MODES`, `OutputMode`, `ViewOptions`, `ListViewOptions`, `resolveOutputMode`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Canonical output-mode contracts; `ListViewOptions` adds `idsOnly?`, and the resolver rejects conflicting machine-output flags.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `paths`                | `getDataDir`, `getStateDir`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Per-user data and state directories for an app name, XDG variables first and platform defaults second, alongside `getConfigPath`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `spinner`              | `createSpinner`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Loading spinner factory wrapping `yocto-spinner` with disable gates.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `stdin`                | `readStdin`, `StdinErrorCode`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Reads piped stdin to the end for a `--stdin` flag; throws `STDIN_IS_TTY` on an interactive terminal instead of waiting for EOF.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `terminal`             | `isCI`, `isStderrTTY`, `isStdinTTY`, `isStdoutTTY`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | TTY / CI detection helpers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `testing` (subpath)    | `describeEmptyMachineOutput`, `createTestProgram`, `captureConsole`, `captureStream`, `mockStdin`, `writeFixtureExtension`, `writeFakeGitRepo`, `buildTokenStore`, `buildSingleEntryStore`, `ingenEntries`, `alanGrant` / `ellieSattler` / `ianMalcolm`, `TestAccount` / `StoreEntry` / `TokenStoreHarness` / `MatchAccount` / `MockStdinOptions` types                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Vitest helpers + fixtures reusable by consuming CLIs: a parametrised empty-state suite (`--json` / `--ndjson` / human modes); a Commander test-program builder (`createTestProgram`; the whole subpath **requires** `commander` since the barrel re-exports it); console / stdout-stderr spies that silence + auto-restore (`captureConsole` / `captureStream`, call inside a test or `beforeEach`); `mockStdin`, which swaps `process.stdin` for a pipe (or a terminal with `isTTY: true`) and restores it after the test; and a canonical stateful in-memory `TokenStore` mock plus shared account fixtures (`buildTokenStore` / `buildSingleEntryStore`) modelling `createKeyringTokenStore`'s default-selection contract — pass `matchAccount` to mirror a consumer's own ref-matching (numeric-id / case-insensitive label); and `writeFixtureExtension` / `writeFakeGitRepo`, which put a runnable extension on disk so the `extensions` subpath can be exercised through a real process.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `usage-tracking`       | `createUsageTracking`, `UsageTracking`, `UsageTrackingOptions`, `UsageHeadersOptions`, `CommandLike`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | The request headers every Todoist CLI sends so backends can attribute API traffic: `User-Agent: <cli>/<version>`, `doist-platform: cli`, `doist-version`, `doist-os` (`macos`/`linux`/`windows`/`unknown`), a per-request `request-id` UUID, a `session-id` UUID per tracker (create one tracker per process so it groups one CLI run), `cli-command` (the active command as a low-cardinality label such as `task:add`), and `cli-agent` (the AI coding agent running the CLI, read once from the environment when the tracker is created: `claude-code`, `codex`, `cursor`, `gemini`, `copilot`, `opencode`, `other` for an agent outside that list, or `none`). Call `setCommand(actionCommand)` from a `preAction` hook (it takes any `CommandLike`, so the root entry needs no `commander`), then pass `headers()` to the SDK client or `mergeHeaders(init)` into a raw `fetch`. `request-id` is separate from the SDKs' `X-Request-Id`, which is an idempotency key sent only on some writes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

## Usage

### Global args + spinner gate

```ts
import { createGlobalArgsStore, createSpinnerGate, createSpinner } from '@todoist/cli-core'

const store = createGlobalArgsStore()
export const isJsonMode = () => store.get().json

const shouldDisableSpinner = createSpinnerGate({
    envVar: 'TD_SPINNER',
    getArgs: store.get,
})
const { withSpinner } = createSpinner({ isDisabled: shouldDisableSpinner })
```

### Empty-state print

```ts
import { printEmpty } from '@todoist/cli-core'

if (tasks.length === 0) {
    printEmpty({ options, message: 'No tasks found.' })
    return
}
```

### Confirming destructive commands

A destructive command previews by default and runs with `--yes`. `requireConfirmation` refuses a script-mode run (`--json`, or the CLI's own `--quiet`) that has neither `--yes` nor `--dry-run`, with `CONFIRMATION_REQUIRED`, before any request is sent. Once the target is resolved, `previewUnlessConfirmed` prints the preview and returns `true` (a `{ status: "preview", command, messages }` object under `--dry-run --json`, the `printDryRun` rows under `--dry-run`, or the summary and `Use --yes to confirm.` without `--yes`), or returns `false` when the command should go ahead.

```ts
import { previewUnlessConfirmed, requireConfirmation } from '@todoist/cli-core'

const command = 'td project delete'
const notes = ['Its tasks are deleted with it.']
const confirmation = { ...options, quiet: isQuiet() }

requireConfirmation(confirmation, { command, hints: notes })
const project = await resolveProjectRef(api, ref)

if (
    previewUnlessConfirmed(confirmation, {
        command,
        action: 'delete project',
        summary: `Would delete project: ${project.name} (id:${project.id})`,
        notes,
        details: { Project: project.name, ID: project.id },
    })
) {
    return
}

await api.deleteProject(project.id)
```

### Reading piped stdin

`readStdin` backs a command's `--stdin` flag. When nothing is piped in (stdin is a terminal) it throws `STDIN_IS_TTY` instead of waiting for an EOF that never comes. It returns the input untrimmed, so the command decides what empty input means.

```ts
import { CliError, readStdin } from '@todoist/cli-core'

if (options.stdin && options.description !== undefined) {
    throw new CliError('CONFLICTING_OPTIONS', 'Cannot use both --description and --stdin')
}
const description = options.stdin ? await readStdin() : options.description
```

In tests, `mockStdin` from `@todoist/cli-core/testing` stands in for the pipe:

```ts
mockStdin('# Notes\n\nBody.\n') // or mockStdin('', { isTTY: true }) for a terminal
```

### Testing helpers (subpath)

Reuse the shared vitest scaffolding instead of hand-rolling it per CLI:

```ts
import { attachStatusCommand } from '@todoist/cli-core/auth'
import {
    alanGrant,
    buildSingleEntryStore,
    captureConsole,
    createTestProgram,
} from '@todoist/cli-core/testing'

it('greets the active account', async () => {
    const logSpy = captureConsole() // silences console.log, auto-restores
    const { store } = buildSingleEntryStore({ token: 'tok', account: alanGrant })
    const program = createTestProgram((p) =>
        attachStatusCommand(p, { store, renderText: (ctx) => `Signed in as ${ctx.account.email}` }),
    )
    await program.parseAsync(['node', 'cli', 'status'])
    expect(logSpy).toHaveBeenCalledWith('Signed in as alan@ingen.com')
})
```

`buildTokenStore` is a stateful in-memory `TokenStore` mock. For a CLI whose store matches refs
differently from the default id/email/label rule, pass `matchAccount` so the mock resolves refs exactly
like production:

```ts
import { buildTokenStore } from '@todoist/cli-core/testing'
import { matchTwistAccount } from './lib/auth-provider.js'

const { store } = buildTokenStore<TwistAccount>({
    entries: [{ account: ACCOUNT_ALAN, isDefault: true }],
    matchAccount: matchTwistAccount,
})
```

The whole `@todoist/cli-core/testing` entrypoint links `commander` (the barrel re-exports
`createTestProgram`) and `vitest` at import time, so install both — consuming CLIs already have them —
and only import this subpath from test files.

### Markdown rendering (optional subpath)

Install the peer-deps in the consuming CLI:

```bash
npm install marked marked-terminal-renderer
```

Then:

```ts
import { preloadMarkdown, renderMarkdown } from '@todoist/cli-core/markdown'

if (!options.json && !options.raw) {
    await preloadMarkdown()
}
console.log(await renderMarkdown(comment.body))
```

If the peer-deps are missing, `preloadMarkdown` throws a clear error pointing to the install command. TypeScript will also fail to resolve the subpath's types until the peers are installed.

### Standard commands (optional subpath)

Install the peer-dep in the consuming CLI:

```bash
npm install commander
```

Then wire `<cli> changelog` in one call:

```ts
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { registerChangelogCommand } from '@todoist/cli-core/commands'
import packageJson from '../package.json' with { type: 'json' }

registerChangelogCommand(program, {
    path: join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'CHANGELOG.md'),
    repoUrl: 'https://github.com/todoist/todoist-cli',
    version: packageJson.version,
})
```

The helper throws `CliError` (`INVALID_TYPE` for a bad `--count`, `FILE_READ_ERROR` if the file can't be read) so the CLI's top-level error handler formats and exits.

Wire `<cli> update` and `<cli> update switch` similarly:

```ts
import { createSpinner, getConfigPath } from '@todoist/cli-core'
import { registerUpdateCommand } from '@todoist/cli-core/commands'
import packageJson from '../package.json' with { type: 'json' }

const { withSpinner } = createSpinner()
registerUpdateCommand(program, {
    packageName: '@todoist/cli',
    currentVersion: packageJson.version,
    configPath: getConfigPath('todoist-cli'),
    changelogCommandName: 'td changelog',
    brewFormula: 'doist/tap/todoist-cli',
    withSpinner,
})
```

A CLI published under a dist-tag of its own pins it instead of choosing a channel:

```ts
registerUpdateCommand(program, {
    packageName: '@todoist/automations-cli',
    currentVersion: packageJson.version,
    configPath: getConfigPath('tda'),
    distTag: 'internal',
    withSpinner,
})
```

`update` checks the configured channel's npm dist-tag (`stable` → `latest`, `pre-release` → `next`), compares against `currentVersion`, and shells out to `npm i -g` (or `pnpm add -g` if `npm_execpath` indicates pnpm). When the CLI was installed via Homebrew (its binary resolves into a brew `Cellar`), it runs `brew upgrade <brewFormula>` instead — set `brewFormula` on brew-distributed CLIs (the brew formula may lag the npm publish, so an upgrade can be a no-op until the formula is bumped). `update switch --stable | --pre-release` flips the persisted `update_channel` field via `updateConfig`, preserving any sibling keys. Both subcommands accept `--json` / `--ndjson`. Errors are `CliError` (`INVALID_FLAGS`, `UPDATE_CHECK_FAILED`, `UPDATE_INSTALL_FAILED`, or the canonical `CONFIG_*` codes if the config file is broken).

`distTag` replaces that channel mapping for a CLI published under a tag of its own (an invite-only CLI on `internal`, say). It installs from the pinned tag, `update switch` and `--channel` are not registered, the config file is never read, and both the human output and the machine record carry `distTag` where they would otherwise carry `channel`.

Both actions read `--json` / `--ndjson` from the command and its ancestors, so they work whether the consumer declares them on its root program or lets `update` own them. Nothing else is inherited: a root option that happens to be named `--check` or `--channel` has no effect on `update`.

The semver helpers (`parseVersion`, `compareVersions`, `isNewer`, `getInstallTag`, `fetchLatestVersion`, `getConfiguredUpdateChannel`) are also exported for ad-hoc use outside the registered command.

### Extensions (optional subpath)

Give a CLI a `gh`-style extension system: `<bin> extension list | create | install | upgrade | remove | exec`, plus `<bin> <name> …` for every installed extension. An extension is a directory named `<bin>-<name>` holding an executable of the same name; the host spawns it with stdio inherited and exits with its exit code. Install the peer-deps in the consuming CLI:

```bash
npm install commander zod
```

Everything host-specific arrives through `ExtensionManagerOptions`:

```ts
import { realpathSync } from 'node:fs'
import { dirname } from 'node:path'
import { getConfigPath, getDataDir, getStateDir } from '@todoist/cli-core'
import { createExtensionManager, registerExtensionCommands } from '@todoist/cli-core/extensions'
import chalk from 'chalk'
import packageJson from '../package.json' with { type: 'json' }

const APP_NAME = 'todoist-cli'

function buildExtensionManager(program: Command) {
    // Snapshot the built-in names before any extension is registered, so an
    // extension can never be measured as shadowing itself.
    const reserved = new Set([
        ...program.commands.flatMap((command) => [command.name(), ...command.aliases()]),
        'extension',
        'ext',
        'completion-server',
    ])

    return createExtensionManager({
        binName: 'td',
        envPrefix: 'TD',
        version: packageJson.version,
        dataDir: getDataDir(APP_NAME),
        stateDir: getStateDir(APP_NAME),
        configDir: dirname(getConfigPath(APP_NAME)),
        hostPath: realpathSync(process.argv[1] ?? ''),
        reservedNames: () => reserved,
        officialSource: { host: 'github.com', owner: 'todoist' },
        officialLabel: 'Todoist',
        // Kept away from npm lifecycle scripts when an extension's
        // dependencies are installed, on top of GH_TOKEN and GITHUB_TOKEN.
        secretEnvVars: ['TODOIST_API_TOKEN'],
        isAccessible,
        theme: { dim: chalk.dim, bold: chalk.bold, green: chalk.green, yellow: chalk.yellow },
    })
}

registerExtensionCommands(program, buildExtensionManager(program))
```

`registerExtensionCommands` registers the `extension` group (alias `ext`) and one pass-through command per installed extension under an `Extensions:` help group. Extension names that collide with a built-in are reported as `shadowed` in `list` and stay reachable through `extension exec`.

A CLI that lazy-loads its commands usually wants the two halves separately. `registerExtensionGroup` is the `extension` group, loaded only for `<bin> extension …`. `registerExtensionPassThrough` discovers what is installed and registers the pass-through commands; it is needed whenever the command token is not a built-in, which is what `--help`, completion and the unknown-command hint all rely on. The host then dispatches before commander parses, so everything after the extension's name reaches it exactly as typed:

```ts
import { findCommandToken, needsExtensionLookup } from '@todoist/cli-core'
import { registerExtensionPassThrough } from '@todoist/cli-core/extensions'

const rawArgs = process.argv.slice(2)
const { token, index } = findCommandToken(rawArgs)
const builtIn = token ? resolveBuiltInCommand(token) : undefined

let extensions: ExtensionCommands | undefined
if (needsExtensionLookup(rawArgs, builtIn, index)) {
    const manager = buildExtensionManager(program)
    extensions = await registerExtensionPassThrough(program, manager, {
        // One definition of what running an extension means, used whether the
        // entry point dispatches here or commander reaches the registered command.
        dispatch: (name, args, hostArgvLength) =>
            manager.dispatch(name, args, { user: requestedUserRef(hostArgvLength) }),
    })
}

if (token && extensions?.names.has(token)) {
    process.exit(await extensions.dispatch(token, rawArgs.slice(index + 1), index))
}

await program.parseAsync(process.argv)
```

`hostArgvLength` is where the host's own arguments stop: `td goals --json` is `--json` for `goals`, not the host's output mode, so a host that reads global flags from `process.argv` has to stop at that boundary before deciding what to pass on.

The environment an extension receives is the contract extension authors write against: `<PREFIX>_EXTENSION=1`, `<PREFIX>_EXTENSION_NAME`, `<PREFIX>_EXTENSION_DIR`, `<PREFIX>_NODE`, `<PREFIX>_PATH`, `<PREFIX>_VERSION`, `<PREFIX>_CONFIG_DIR`, `<PREFIX>_USER` (set or explicitly cleared from `DispatchOptions.user`), `<PREFIX>_ACCESSIBLE` (from `isAccessible`), plus anything the host adds through `DispatchOptions.env`. Credentials are never injected: an extension calls the host back with `"$<PREFIX>_NODE" "$<PREFIX>_PATH" …`.

`extension create` scaffolds from the `bash` and `node` templates this package ships (`defaultTemplatesDir()`), rendered with `{{NAME}}`, `{{DIRNAME}}`, `{{BIN}}`, `{{ENV_PREFIX}}`, `{{VERSION}}`, `{{DESCRIPTION}}` and `{{OWNER}}`. A host with its own set passes `templatesDir` to `registerExtensionCommands` / `registerExtensionGroup`; inside a template directory, `executable` becomes `<bin>-<name>`, `extension.json` becomes `<bin>-extension.json` and `gitignore` becomes `.gitignore`.

Manifests and the per-extension state file are validated with `zod`, loaded lazily so it never sits on the `--version` path. A host that has not installed it gets a `CliError`-style message naming the fix the first time a manifest is read. Every failure is a `CliError` with an `ExtensionErrorCode` (`EXTENSION_NOT_FOUND`, `EXTENSION_NAME_RESERVED`, `EXTENSION_CHECKSUM_MISMATCH`, `EXTENSION_NPM_MISSING`, …), all folded into `CliErrorCode`.

For tests, `@todoist/cli-core/testing` exports `writeFixtureExtension` and `writeFakeGitRepo`, which put a runnable extension on disk that reports its arguments and `<PREFIX>_*` environment as JSON.

### Auth (optional subpath)

Wire `<cli> [auth] login` and the supporting OAuth runtime. cli-core ships the standard public-client PKCE flow (`createPkceProvider`), the RFC 7591 Dynamic Client Registration flow (`createDcrProvider`), and the `attachLoginCommand` Commander helper that drives `runOAuthFlow` end-to-end. Other bespoke flows (device code, magic link, username / password) implement the `AuthProvider` interface directly — no cli-core release needed. Token storage is a `TokenStore` the consumer provides; cli-core does not ship a default.

#### Install

```bash
npm install commander open
```

`commander` is required when using `attachLoginCommand`. `open` is optional. The authorize URL is **always** surfaced via `onAuthorizeUrl` (or printed to stdout in human mode, stderr in `--json` / `--ndjson` mode) — even when the browser launch succeeds — because the launch can resolve cleanly yet open no actual browser (WSL silent no-op, headless Linux, locked-down corporate envs). WSL hosts get routed through `cmd.exe` directly so the user's real Windows browser opens. Headless Linux skips the launch entirely and relies on the URL print.

#### Quick start (PKCE)

```ts
import { attachLoginCommand, createPkceProvider } from '@todoist/cli-core/auth'
import type { TokenStore } from '@todoist/cli-core/auth'

type Account = { id: string; label?: string; email: string }

const store: TokenStore<Account> = createTokenStore() // see "Implementing TokenStore" below

const provider = createPkceProvider<Account>({
    authorizeUrl: ({ handshake }) => `${handshake.baseUrl as string}/oauth/authorize`,
    tokenUrl: ({ handshake }) => `${handshake.baseUrl as string}/oauth/token`,
    clientId: ({ flags }) => flags.clientId as string,
    // Optional: add extra form parameters to the authorization-code token
    // request (e.g. Zendesk's `expires_in` / `refresh_token_expires_in`).
    tokenRequestParams: async ({ handshake, flags }) => ({
        // `handshake` carries the authorize-time state; `flags` carries any
        // runtime CLI flags that shaped the flow.
        expires_in: 172800,
        refresh_token_expires_in: 7776000,
    }),
    validate: async ({ token, handshake }) => probeUser(token, handshake.baseUrl as string),
})

const auth = program.command('auth')
attachLoginCommand<Account>(auth, {
    provider,
    store,
    preferredPort: 54969,
    portFallbackCount: 5,
    resolveScopes: ({ readOnly }) => (readOnly ? ['read'] : ['read', 'write']),
    renderSuccess: () => `<html>...</html>`,
    renderError: (message) => `<html>${message}</html>`,
    onSuccess: ({ account, view }) => {
        if (view.json) console.log(JSON.stringify({ account }))
        else console.log(`Signed in as ${account.label ?? account.id}`)
    },
}).description('Authenticate via OAuth')
```

`attachLoginCommand` returns the new `Command` so you can chain `.description(...)` / `.option(...)` / `.addHelpText(...)`. Any consumer-attached options land in the `flags` object passed to `resolveScopes`, `onSuccess`, and the provider hooks.

The `authorizeUrl` / `tokenUrl` / `clientId` resolvers may return `string` **or** `Promise<string>` — so a consumer can resolve the base URL or client id asynchronously (reading config, prompting the user) without abandoning `createPkceProvider`. `tokenRequestParams` is the equivalent escape hatch for authorization-code token requests: it is optional, receives the same `handshake` + `flags` context as the other provider hooks, and may return either a plain object or a `Promise` when the extra parameters need to be resolved asynchronously. This is useful for providers that require non-standard form fields such as Zendesk's `expires_in` or `refresh_token_expires_in`.

An injected `fetchImpl` is used for the token exchange **and** the refresh grant (threaded into `oauth4webapi` via its `customFetch`), so a custom transport — proxy dispatcher, decompression — applies on every OAuth call rather than being bypassed by the library's global `fetch`.

**Resource indicators.** Set the optional `resource` ([RFC 8707](https://datatracker.ietf.org/doc/html/rfc8707)) when the authorization server and the API the token is for are different origins, so the issued token's audience targets that API. It is added to the authorize URL and to both the `authorization_code` and `refresh_token` token requests — the refresh leg included, so a rotated token keeps the audience the original grant asked for. Like the other resolvers it takes a literal string or a `({ handshake, flags }) => string | Promise<string>` function, for per-environment resources. A configured `resource` is applied after `tokenRequestParams`, so the value on the token request always matches the one on the authorize request (RFC 8707 §2.2 requires them to agree); with `resource` unset, `tokenRequestParams` can still supply one by hand. `createDcrProvider` takes the same option.

#### Quick start (client ID metadata document)

For an authorization server that accepts a [client ID metadata document](https://datatracker.ietf.org/doc/html/draft-parecki-oauth-client-id-metadata-document) — the `client_id` is the https URL of a JSON document you host, the server fetches it instead of requiring a registration step, and the client is public with mandatory PKCE. There is no separate factory: it is `createPkceProvider` with the document URL as `clientId`.

```ts
const provider = createPkceProvider<Account>({
    authorizeUrl: 'https://auth.example.com/oauth/authorize',
    tokenUrl: 'https://auth.example.com/oauth/token',
    // The document URL *is* the client_id — no registration round-trip.
    clientId: 'https://cli.example.com/.well-known/oauth-client',
    // The API this token is for, when it isn't the authorization server.
    resource: 'https://api.example.com',
    validate: async ({ token }) => probeUser(token),
})
```

The document you host must declare `redirect_uris` that cover the local callback `runOAuthFlow` binds (`http://127.0.0.1:<port>/callback` by default, on a port chosen at login time — servers that follow the loopback rules in RFC 8252 §7.3 ignore the port when matching). Hosting the document is the consumer's job; cli-core only sends the URL. Unlike DCR this needs no `oauth4webapi` peer dep for login — only for silent refresh.

#### Quick start (Dynamic Client Registration)

For providers that issue per-install `client_id` / `client_secret` via [RFC 7591](https://datatracker.ietf.org/doc/html/rfc7591). `createDcrProvider` registers in `prepare()`, then drives the standard PKCE authorize / token-exchange dance against the resulting client and (optionally) refreshes it later. Registration, token exchange, and refresh run through [`oauth4webapi`](https://github.com/panva/oauth4webapi) (the same optional peer dep PKCE refresh uses — `npm install oauth4webapi`), so endpoints must be HTTPS and the registration endpoint must return RFC 7591-conformant `201` responses.

```ts
import { attachLoginCommand, createDcrProvider } from '@todoist/cli-core/auth'

const provider = createDcrProvider<Account>({
    registrationUrl: 'https://example.com/oauth/register',
    authorizeUrl: 'https://example.com/oauth/authorize',
    tokenUrl: 'https://example.com/oauth/token',
    // Optional RFC 8707 resource indicator — set when the authorization server
    // and the protected resource (API) are different origins, so the issued
    // token's audience targets the API. Added to the authorize URL and the
    // code-exchange + refresh token requests.
    resource: 'https://api.example.com',
    clientMetadata: {
        clientName: 'Example CLI',
        clientUri: 'https://github.com/example/cli',
        logoUri: 'https://example.com/logo.png',
        applicationType: 'native',
        tokenEndpointAuthMethod: 'client_secret_basic', // default
    },
    validate: async ({ token }) => probeUser(token),
    // Optional: reuse a registered client across logins instead of minting a
    // fresh one each time. The consumer owns persistence; key the cache on
    // `input.redirectUri` (the registration is bound to its redirect URIs).
    loadClient: (input) => readCachedClient(input.redirectUri),
    saveClient: (client, input) => writeCachedClient(client, input.redirectUri),
})
```

The DCR-issued `client_id` (and `client_secret`, if returned) are stashed in the handshake and threaded through the rest of the flow. The server-returned `token_endpoint_auth_method` is authoritative (RFC 7591 §3.2.1) and overrides the configured one. By default the token exchange uses `Authorization: Basic` with each credential component percent-encoded via `encodeURIComponent` (RFC 3986) rather than oauth4webapi's stricter RFC 6749 §2.3.1 form-url-encoding. Both escape genuinely reserved chars (`:` / `%` / `+` / `/`) so a conformant server reconstructs them, but §2.3.1 _also_ escapes the unreserved `-` `_` `.` `~` — which breaks servers that don't url-decode the Basic credential (a DCR-issued `twd_…` would arrive as `twd%5F…` and miss the lookup). Pass `tokenEndpointAuthMethod: 'client_secret_post'` to send credentials in the body instead, or `'none'` for a public-client registration. When the registration response carries no `client_secret`, the exchange falls back to a public-client POST regardless of the requested method. Any extra registration metadata (e.g. `software_statement`) goes in `clientMetadata.extra`.

**Client caching.** By default cli-core does not cache the registered client — each login mints a fresh one. Supply `loadClient` / `saveClient` to reuse one: a cache hit short-circuits `prepare()` (skipping both the registration round-trip and the `oauth4webapi` load), and the returned `DcrRegisteredClient` shape is validated before use. Because an RFC 7591 registration is bound to its `redirect_uris` and `runOAuthFlow` may pick a different callback port/path on a later login, the cache must be keyed on `PrepareInput.redirectUri`.

**Refresh.** `createDcrProvider` implements `refreshToken`, so DCR consumers can use the standard `refreshAccessToken` silent-refresh path (same client auth and `resource` as the code exchange). Unlike `createPkceProvider` — whose `clientId` is a static provider option — a DCR `clientId` is minted at registration and cli-core does not persist the handshake (`runOAuthFlow` stores only the token bundle). So the consumer must reconstruct the refresh handshake from persisted account metadata and pass it via `refreshAccessToken({ handshake })`: at minimum `clientId`, plus `clientSecret` / `tokenEndpointAuthMethod` for a confidential client.

Both `createPkceProvider` and `createDcrProvider` accept an optional `errorHints: string[]` that is prepended to every `CliError` they throw. Use it for CLI-specific remediation that should accompany every auth failure (e.g. `['Try again: tw auth login', 'Or set TWIST_API_TOKEN environment variable']`). Server-returned response bodies (for non-2xx replies) are appended after the user hints so the actionable hint stays at the top.

#### Sibling attachers (`logout` / `status` / `token` / `refresh-token view`)

The same registrar shape covers the other auth subcommands. Each returns the new `Command` for chaining and shares the same `TokenStore<TAccount>` instance.

```ts
import {
    attachLogoutCommand,
    attachRefreshTokenViewCommand,
    attachStatusCommand,
    attachTokenViewCommand,
} from '@todoist/cli-core/auth'

attachLogoutCommand<Account>(auth, {
    store,
    revokeToken: async ({ token }) => {
        // Optional pre-clear server-side revocation. Errors are swallowed so
        // local logout always succeeds — surface diagnostics via your own
        // logging if you need them.
        await api.revokeToken(token)
    },
    onCleared: ({ account, view }) => {
        // Optional follow-up — surface keyring-fallback warnings, etc.
        // Route extra prose to stderr in machine-output mode.
        if (!view.json && !view.ndjson && account) {
            console.log(`Cleared credential for ${account.label ?? account.id}.`)
        }
    },
})

attachStatusCommand<Account>(auth, {
    store,
    fetchLive: async ({ token }) => probeUser(token), // throws CliError on 401
    renderText: ({ account }) => [
        `Signed in as ${account.label ?? account.id}`,
        `  Email: ${account.email}`,
    ],
    renderJson: ({ account }) => ({ id: account.id, email: account.email }),
})

attachTokenViewCommand<Account>(auth, {
    store,
    envVarName: 'TODOIST_API_TOKEN', // refuse to print when the env var is populated
    // Optional: rotate an expiring token before printing so scripts get one
    // that works right now. Same shape as `refreshAccessToken` minus store/ref.
    refresh: { provider, lockPath: `${getConfigPath('todoist')}.refresh.lock` },
})

attachRefreshTokenViewCommand<Account>(auth, {
    store,
})
```

`attachLogoutCommand` snapshots `store.active(ref)` when either `--user <ref>` is supplied or one of the consumer hooks (`revokeToken` / `onCleared`) needs the prior account, calls `store.clear(ref)`, awaits `revokeToken({ token, account, ref, view, flags })` for best-effort server-side revocation, emits `✓ Logged out` (human) or `{ "ok": true }` (`--json`, silent under `--ndjson`), and finally fires `onCleared({ account, ref, view, flags })`. `ref` is the parsed `--user` argument (or `undefined`) so consumers can distinguish "nothing was stored" (`account: null`, `ref: undefined`) from "cleared an unreadable record by ref" (`account: null`, `ref: "me"`). `revokeToken` failures are always swallowed; the pre-flight snapshot's error contract is covered in the `--user <ref>` section below. The exported `AttachLogoutRevokeContext<TAccount>` is the ctx type for typing standalone revoke implementations.

`attachStatusCommand` reads the active credential — preferring `store.activeBundle` when `fetchLive` is supplied, so the access token and the full bundle come from a single keyring read — optionally runs `fetchLive` (consumer translates 401 → `CliError('NO_TOKEN', …)`), then dispatches to `renderJson` (`--json` / `--ndjson` via `formatJson` / `formatNdjson`, defaults to the account itself, **only invoked in machine-output mode**) or `renderText` (human mode, string or array of lines). When the store is empty it throws `CliError('NOT_AUTHENTICATED', 'Not signed in.')` unless `onNotAuthenticated` is supplied. `fetchLive` receives `{ account, token, bundle?, view, flags }` — `bundle` carries the refresh-side metadata (expiry, refresh token) when the store implements `activeBundle`, so a consumer can render expiry without a second read. Pass `refresh: { provider, lockPath, skewMs?, handshake? }` to run `refreshAccessToken` first: `fetchLive` then probes with the rotated token and `bundle` reflects the post-refresh expiry, so `status` self-heals the same way API commands do instead of reporting a stale token. See `attachTokenViewCommand` below for the fallback rules; they are shared.

Both attachers strip the standard `--json` / `--ndjson` / `--user` registrar flags from the parsed options and pass the remainder to their callbacks as `flags` — same escape hatch `attachLoginCommand` uses, so a consumer can chain e.g. `.option('--full')` and read it in `revokeToken` / `onCleared` / `renderText` / `fetchLive` / `renderJson` / `onNotAuthenticated`.

`attachTokenViewCommand` writes the bare stored token to stdout (no envelope, pipe-safe) and appends a trailing newline only when stdout is a TTY. When `envVarName` is set and the env var is populated, it throws `CliError('TOKEN_FROM_ENV', …)` to avoid disclosing a token the CLI did not manage. Defaults to subcommand name `token`; pass `name: 'view'` to nest under an existing `token` group.

Without `refresh`, `token` prints whatever is stored — which, for OAuth accounts whose access token has expired, is a token that no longer works. Pass `refresh: { provider, lockPath, skewMs?, handshake? }` (`TokenRefreshOptions`, the `refreshAccessToken` options minus `store` / `ref` / `force`) to rotate an expiring token first so `export TOKEN="$(cli auth token)"` always hands scripts a usable one. The env-var guard runs before any refresh, so a refused print never touches the network. Behaviour, shared with `status`:

- The bundle is read once. When there is nothing to rotate with — no refresh token, a store without `activeBundle` + `setBundle`, a provider without `refreshToken`, or the token isn't inside the skew window yet — the stored token is used as-is, with no second store read and no network call. Empty stores and `--user` misses keep their existing `NOT_AUTHENTICATED` / `ACCOUNT_NOT_FOUND` handling.
- `refreshAccessToken` runs only when a rotation is genuinely due, and its errors propagate: `AUTH_REFRESH_EXPIRED` (refresh token rejected; re-login required), `AUTH_STORE_READ_FAILED`, and an `AUTH_REFRESH_UNAVAILABLE` raised by the provider itself (a DCR handshake missing `clientId`, `oauth4webapi` not installed) — that last one is a wiring fault the consumer needs to see, not a reason to print a possibly-dead token.
- `AUTH_REFRESH_TRANSIENT` is the one exception: while the stored token is still valid it is used and the next invocation retries; once it has expired the error propagates, since a retryable failure beats handing a script a dead token.

`attachRefreshTokenViewCommand` wires `refresh-token view`, reads `store.activeBundle(ref)`, and writes the bare stored refresh token to stdout with the same pipe-safe newline behavior. It throws `CliError('AUTH_REFRESH_UNAVAILABLE', …)` when the store does not implement `activeBundle` or the matched credential has no refresh token. Pass `groupName` / `name` to customize the parent and child command names.

#### Account selection (`account list` / `use` / `current` / `remove`)

For multi-account CLIs, `attachAccountListCommand`, `attachAccountUseCommand`, `attachAccountCurrentCommand`, and `attachAccountRemoveCommand` wire `account list`, `account use <ref>`, `account current`, and `account remove <ref>` against the `TokenStore` contract (`list()` / `setDefault()` / `clear()` / `active()` / the optional token-free `activeAccount()`). Attach them to an `account` parent command — the same registrar shape as the auth siblings.

```ts
import {
    attachAccountCurrentCommand,
    attachAccountListCommand,
    attachAccountRemoveCommand,
    attachAccountUseCommand,
} from '@todoist/cli-core/auth'

const account = program.command('account')

attachAccountListCommand<Account>(account, {
    store,
    // Optional. Defaults to `<label ?? id> (id:<id>)` (+ ` (default)`); empty-state line otherwise.
    renderText: ({ accounts }) =>
        accounts.map(
            ({ account, isDefault }) => `${account.email}${isDefault ? ' (default)' : ''}`,
        ),
    // Optional per-account machine payload (one `accounts[]` entry / one ndjson line).
    renderJson: ({ account, isDefault }) => ({ id: account.id, email: account.email, isDefault }),
})

attachAccountUseCommand<Account>(account, {
    store,
    onDefaultSet: ({ ref }) => clearCachedClient(), // optional follow-up
})

attachAccountCurrentCommand<Account>(account, {
    store,
    // Optional. Defaults to `<label ?? id> (id:<id>)` (+ ` (default)`).
    renderText: ({ account, isDefault }) => `${account.email}${isDefault ? ' (default)' : ''}`,
    // Drive out-of-store credential sources (env var, legacy creds) here.
    onNotAuthenticated: ({ view }) => renderEnvOrLegacy(view),
})

attachAccountRemoveCommand<Account>(account, {
    store,
    onRemoved: ({ account }) => warnIfKeyringFellBack(account), // optional follow-up
})
```

`attachAccountListCommand` reads `store.list()` and renders every stored account. `--json` emits a `{ accounts, default }` envelope where `default` is the default entry's `account.id` (or `null`); `--ndjson` streams one per-account object per line (the same shape as the `accounts[]` entries — no envelope, no `default`); human mode uses `renderText`. `renderJson` is invoked once per account and only in machine-output mode. Both renderers are optional — omit them for the built-in defaults.

`attachAccountUseCommand` takes a positional `<ref>`, calls `store.setDefault(ref)` (a ref miss propagates `CliError('ACCOUNT_NOT_FOUND', …)`), then emits `✓ Default account set to <ref>` (human) or `{ "ok": true, "default": <id> }` (`--json`, silent under `--ndjson`). The `--json` `default` is the resolved account's canonical `id` (re-read from `store.list()` after the write) so it round-trips against what `account list --json` reports for the same account; the human line echoes the raw `<ref>` you typed. The optional `onDefaultSet({ ref, view, flags })` hook fires after the success line for CLI-specific follow-ups.

`attachAccountCurrentCommand` is selector-less: it resolves the active account token-free via `store.activeAccount()` when the store implements it (falling back to `store.active()` + `store.list()`), so the `(default)` marker matches `account list` without paying a token read this command never uses. `--json` / `--ndjson` emit `{ account, isDefault }` by default (override via `renderJson`, validated for serializability); human mode uses `renderText`. When nothing resolves it invokes `onNotAuthenticated({ view, flags })`, or throws `CliError('NOT_AUTHENTICATED', …)` when no hook is supplied — that hook is where consumers render out-of-store credential sources (an env-var token, legacy single-user creds).

`attachAccountRemoveCommand` takes a positional `<ref>` and delegates resolution + deletion to `store.clear(ref)`, which the contract defines as token-free and atomic: it returns the removed account (plus whether it was the effective default) or `null` when `ref` matched nothing. Routing everything through `clear` means a broken/unreadable keyring entry stays removable (no token read, unlike `active(ref)` which may throw `AUTH_STORE_READ_FAILED`), and the store — not the attacher — owns ref-matching, so there's no before/after `list()` diff to race a concurrent mutation. A `null` return surfaces as `CliError('ACCOUNT_NOT_FOUND', …)`. `--json` emits `{ ok: true, removed: <id> }`; `--ndjson` is silent; human mode prints `✓ Removed <label ?? id>` with a ` (default)` marker when the removed account was the default — the marker states only what _was_ removed, not whether a survivor is now the implicit default (override the whole human block via `renderText`). The optional `onRemoved` hook fires after the success line — use it for store-specific follow-ups not on the `TokenStore` contract (e.g. surfacing a keyring-fallback warning).

#### Standard flag set

`attachLoginCommand` registers four flags on the `login` subcommand:

| Flag                     | Effect                                                                                 |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `--read-only`            | Threaded through to `resolveScopes` and the provider hooks via `readOnly`.             |
| `--callback-port <port>` | Override `preferredPort` per invocation. Validated as `[0..65535]`; `0` = OS-assigned. |
| `--json`                 | Machine-output mode. Authorize-URL print is routed to stderr.                          |
| `--ndjson`               | Machine-output mode. Same print routing.                                               |

Under `--json` / `--ndjson`, the always-printed authorize URL goes to stderr so the JSON / NDJSON envelope on stdout stays clean. Pass `onAuthorizeUrl` to override the destination. The success / error HTML returned by `renderSuccess` / `renderError` is a render hook — every CLI brings its own template (no shared layout enforced).

#### Implementing `TokenStore`

`TokenStore` is uniformly multi-user-shaped — single-user CLIs implement `list` / `setDefault` trivially against their one stored account. There is no separate single-user contract.

```ts
import { CliError, getConfigPath, readConfig, updateConfig, writeConfig } from '@todoist/cli-core'
import type { AccountRef, TokenStore } from '@todoist/cli-core/auth'

type Account = { id: string; label?: string; email: string }
type StoredAuth = { account: Account; token: string }

const configPath = getConfigPath('outline-cli')

function matches(account: Account, ref: AccountRef): boolean {
    return account.id === ref || account.label === ref
}

// Single-user impl. Honour `ref` on every method — returning null on a miss
// is what lets the attachers translate `<cmd> --user wrong` into a typed
// `ACCOUNT_NOT_FOUND` error instead of a misleading success or
// `NOT_AUTHENTICATED`.
export const tokenStore: TokenStore<Account> = {
    async active(ref?: AccountRef) {
        const config = await readConfig<{ auth?: StoredAuth }>(configPath)
        if (!config.auth) return null
        if (ref !== undefined && !matches(config.auth.account, ref)) return null
        return { account: config.auth.account, token: config.auth.token }
    },
    async set(account, token) {
        await updateConfig<{ auth: StoredAuth }>(configPath, { auth: { account, token } })
    },
    async clear(ref?: AccountRef) {
        const config = await readConfig<{ auth?: StoredAuth }>(configPath)
        if (!config.auth) return
        if (ref !== undefined && !matches(config.auth.account, ref)) return
        const { auth: _drop, ...rest } = config
        await writeConfig(configPath, rest)
    },
    async list() {
        const snapshot = await this.active()
        return snapshot ? [{ account: snapshot.account, isDefault: true }] : []
    },
    async setDefault(ref: AccountRef) {
        const snapshot = await this.active()
        if (!snapshot || !matches(snapshot.account, ref)) {
            throw new CliError('ACCOUNT_NOT_FOUND', `No stored account matches "${ref}".`)
        }
        // Single-user store — already the default.
    },
}
```

For multi-account storage (OS keychain, per-user config slots, …), implement the same five methods against your backend and honour `ref` on `active` / `clear` / `setDefault`. `AccountRef` is an opaque `string` — cli-core does not constrain matching semantics (id-exact, email-case-insensitive, label, …). The store impl owns that.

##### Refresh-token storage (`TokenBundle`)

Stores that target servers issuing refresh tokens may implement the optional `setBundle(account, bundle, options?)` method. `TokenBundle` carries `{ accessToken, refreshToken?, accessTokenExpiresAt?, refreshTokenExpiresAt? }`. Stores that omit `setBundle` continue to work — cli-core helpers (`persistBundle`) fall back to `set(account, bundle.accessToken)` and silently drop refresh state. `KeyringTokenStore` implements `setBundle` as a required override and stores both tokens together in the account's one keyring item, so a read costs one OS credential-manager access (on macOS, at most one Keychain prompt). Records written in the older two-item layout still read, and move to one item on their next write.

`active()` stays narrow — `{ token, account }` only — so commands that only need the access token don't pay extra keyring IPC. The companion read method `activeBundle?(ref)` returns the full bundle (`{ account, bundle }`) and is the read path the silent-refresh helper requires. Optional on the contract; `KeyringTokenStore` implements it as a required override and reads the account's one keyring item. Only a record still in the older two-item layout also reads the separate refresh item, and the `hasRefreshToken: false` record gate skips that read on access-only records.

The `persistBundle({ store, account, bundle, promoteDefault?, preserveStorage? })` helper is the recommended write path for bundle-capable consumers — it prefers `setBundle` when available and falls back to `set` otherwise (the `set` fallback can't honour `promoteDefault`, so multi-account stores wanting silent-refresh-safe selection must implement `setBundle`). `runOAuthFlow` persists the full bundle through `persistBundle` with `promoteDefault: true`.

##### Silent refresh (`refreshAccessToken`)

`refreshAccessToken({ store, provider, lockPath, skewMs?, force?, ref?, handshake? })` rotates the access token using the stored refresh token. Use **proactively** before each authenticated call (skew defaults to 60s) or **reactively** with `force: true` after a 401. Persists the rotated bundle via `persistBundle` _without_ `promoteDefault` so a background rotation can't re-pin account selection, and with `preserveStorage: true` so the rotated credential stays in the backend that held the previous one. `handshake` (default `{}`) is forwarded to `provider.refreshToken` for resolvers that need runtime context (e.g. a `--env`-derived base URL). It may also be a function `({ account }) => Record | Promise<Record>` (`RefreshHandshake`, ctx typed as `RefreshHandshakeContext`), called with the stored account, for per-account context such as a DCR `clientId` or a per-instance base URL that lives on the account record rather than in the token bundle. It is invoked only when a rotation is actually due, and before the refresh lock is taken, so a slow resolver cannot hold the lock long enough (`15s`) for a concurrent invocation to treat it as stale and steal it.

`lockPath` is caller-provided (cli-core doesn't interpret `~` or know where your config lives) — `O_EXCL` on that path serialises concurrent CLI invocations so only one POSTs and the rest re-read the rotated bundle. The rest wait until the holder releases the lock, or until the lock is 15s old and counts as abandoned, when one of them takes it over. Recommended path: `${getConfigPath(serviceName)}.refresh.lock`.

Error contract:

- `AUTH_REFRESH_EXPIRED` — server rejected the refresh token (`invalid_grant`, including 400 and 401 since some reverse proxies remap). Caller should prompt re-login.
- `AUTH_REFRESH_TRANSIENT` — 5xx, network, non-JSON body, lock timeout. Caller may retry.
- `AUTH_REFRESH_UNAVAILABLE` — refresh isn't possible in the current setup: no refresh token stored, the store doesn't implement **both** `activeBundle` and `setBundle` (a full bundle must be readable and persistable), the credential was removed mid-refresh, the provider doesn't implement `refreshToken`, or the optional `oauth4webapi` peer dep isn't installed.

The PKCE provider (`createPkceProvider`) and the DCR provider (`createDcrProvider`) both implement `refreshToken` via the [`oauth4webapi`](https://github.com/panva/oauth4webapi) library — carrying the configured RFC 8707 `resource` indicator onto the refresh grant so the rotated token keeps its audience — declared as an **optional peer dependency** — only CLIs that opt into refresh or use `createDcrProvider` need to install it (`npm install oauth4webapi`). For DCR, reconstruct the refresh handshake (`clientId`, plus `clientSecret` / `tokenEndpointAuthMethod` for confidential clients) from persisted account metadata and pass it via `refreshAccessToken({ handshake })`, since cli-core doesn't persist the DCR handshake. Providers built directly against the `AuthProvider` interface (e.g. device code) implement the `refreshToken?` hook themselves; the storage and helper contract is identical.

#### Keyring primitive (`createSecureStore`)

When the OS credential manager is the right place for your token, `createSecureStore` is a thin cross-platform wrapper around `@napi-rs/keyring`. It exposes a three-method handle (`getSecret` / `setSecret` / `deleteSecret`) for one slot identified by `serviceName` + `account`:

```ts
import { createSecureStore, SecureStoreUnavailableError } from '@todoist/cli-core/auth'

const slot = createSecureStore({ serviceName: 'todoist-cli', account: 'api-token' })

try {
    await slot.setSecret(token)
} catch (error) {
    if (error instanceof SecureStoreUnavailableError) {
        // Keyring unreachable (WSL without D-Bus, missing native binary on an
        // exotic arch, Keychain locked, …). Fall back to wherever your CLI
        // stores fallback state — config file with a clear plaintext warning,
        // an env-var prompt, etc.
    } else {
        throw error
    }
}
```

Every failure mode — `@napi-rs/keyring` failing to load on an arch without a prebuilt binary, libsecret not running on a headless Linux box, the Keychain prompting and the user denying — is normalised into `SecureStoreUnavailableError`. On Linux the store is pinned to the Secret Service: `@napi-rs/keyring` would otherwise fall back silently to the kernel keyutils keyring, which is in-memory and scoped to the login session, so a credential written there can't be read from another terminal, a cron job, or after a restart. A host with no Secret Service therefore reports `SecureStoreUnavailableError` and the token store's credential-store policy decides what happens next. The `@napi-rs/keyring` module is dynamic-imported so a missing native binary doesn't crash module load before the error can surface.

`@napi-rs/keyring` is declared in cli-core's own `optionalDependencies`, so npm pulls it in transitively when you install `@todoist/cli-core` — your consumer CLI does not need to add it explicitly. The library ships pre-built native binaries for Windows (Credential Manager), macOS (Keychain), and Linux glibc + musl (libsecret / Secret Service).

#### Multi-account keyring-backed `TokenStore`

`createKeyringTokenStore` wires `createSecureStore` into the `TokenStore` contract for multi-account CLIs. Secrets live in the OS credential manager; per-user metadata stays in the consumer's config via a small `UserRecordStore` port the consumer implements. Its default `fallback` policy preserves the historic behavior: when the keyring is unreachable it writes a `fallbackToken` field on the user record and exposes a warning on `getLastStorageResult()`.

```ts
import {
    createKeyringTokenStore,
    type CredentialStore,
    type UserRecordStore,
} from '@todoist/cli-core/auth'

type Account = { id: string; label?: string; email: string }

// Adapter over the consumer's existing config.json shape.
const userRecords: UserRecordStore<Account> = {
    async list() {
        /* read from config */
    },
    async upsert(record) {
        /* replace, do not merge — see UserRecordStore docs */
    },
    async remove(id) {
        /* … */
    },
    async getDefaultId() {
        /* … */
    },
    async setDefaultId(id) {
        /* … */
    },
    describeLocation() {
        return '~/.config/todoist-cli/config.json'
    },
}

export const tokenStore = createKeyringTokenStore<Account>({
    serviceName: 'todoist-cli',
    userRecords,
    recordsLocation: '~/.config/todoist-cli/config.json',
})

// In your login command's onSuccess:
const storage = tokenStore.getLastStorageResult()
if (storage?.warning) console.error('Warning:', storage.warning)
```

Set `credentialStore` to control credential writes:

- `'fallback'` (the default) tries the system credential manager and falls back to plaintext only when it is unavailable.
- `'system'` is strict: an unavailable credential manager fails the write and never writes a plaintext credential.
- `'plaintext'` deliberately writes to the user record without calling the credential manager. Every successful write returns a plaintext warning through `getLastStorageResult()`.

Silent refresh (`setBundle` with `preserveStorage: true`) ignores the configured policy for a record that already holds a plaintext credential and writes the rotated tokens back to plaintext, so a user's `plaintext` choice at login is not undone by the next rotation. Records held in the credential manager keep using the configured policy.

The option may be a value or a resolver, which lets a consuming CLI select the policy from a command option parsed after the store is constructed:

```ts
let credentialStore: CredentialStore = 'system'

const tokenStore = createKeyringTokenStore<Account>({
    serviceName: 'todoist-cli',
    userRecords,
    recordsLocation: '~/.config/todoist-cli/config.json',
    credentialStore: () => credentialStore,
})
```

The returned store satisfies the full `TokenStore` contract — including `list()` / `setDefault(ref)` / `ref`-aware `active` / `clear` — so it plugs straight into the `logout` / `status` / `token` attachers. Default ref matching is `account.id === ref || account.label === ref`; override `matchAccount` to broaden it (e.g. case-insensitive email).

When a matching record exists but the keyring read fails, `active(ref)` throws `CliError('AUTH_STORE_READ_FAILED', …)`. `attachLogoutCommand` catches it specifically so `logout --user <ref>` still clears the local record even with the keyring offline; status / token-view propagate it because they can't render without the token.

For sync/lazy-decrypt or fully bespoke backends, implement `TokenStore` directly.

For one-time migration of a v1 single-user token into the v2 multi-user shape, use `migrateLegacyAuth` from a postinstall hook. The helper requires a durable **migration marker** the consumer owns — a boolean persisted in their config — so the migration is genuinely one-way: a later `logout` (which empties `userRecords`) followed by a reinstall won't re-migrate a stale legacy token.

```ts
import { getConfigPath, readConfig, updateConfig } from '@todoist/cli-core'
import { migrateLegacyAuth } from '@todoist/cli-core/auth'

const configPath = getConfigPath('todoist-cli')

const result = await migrateLegacyAuth<Account>({
    serviceName: 'todoist-cli',
    legacyAccount: 'api-token',
    userRecords,
    // Durable one-way gate. Persist `migrated_v2: true` in your config
    // after a successful migration; check it on every run.
    hasMigrated: async () =>
        (await readConfig<{ migrated_v2?: boolean }>(configPath)).migrated_v2 === true,
    markMigrated: async () =>
        updateConfig<{ migrated_v2: boolean }>(configPath, { migrated_v2: true }),
    loadLegacyPlaintextToken: async () =>
        (await readConfig<{ api_token?: string }>(configPath)).api_token ?? null,
    identifyAccount: async (token) => fetchUser(token),
    cleanupLegacyConfig: async () => clearLegacyAuthFields(configPath),
    silent: true,
    logPrefix: 'todoist-cli',
})

if (result.status === 'skipped' && result.reason === 'legacy-keyring-unreachable') {
    // Retryable — the next postinstall run with the keyring online will
    // pick up where this one left off.
}
```

`MigrateAuthResult` is a discriminated union on `status` (`'already-migrated' | 'no-legacy-state' | 'migrated' | 'skipped'`). `migrated` carries the resolved `account`; `skipped` carries a stable `reason` (`'identify-failed' | 'legacy-keyring-unreachable' | 'user-record-write-failed' | 'marker-write-failed'`) plus a free-form `detail`.

The helper is best-effort throughout: any failure (offline keyring, network error fetching the user, upsert blip) leaves the v1 state untouched so the consumer's runtime fallback can keep serving the legacy token until the next attempt. `markMigrated()` is called **before** the legacy keyring delete + `cleanupLegacyConfig`, so cleanup failures can't cause re-migration on the next run — the marker is the one-way gate, not cleanup success. The legacy delete and `cleanupLegacyConfig` run concurrently via `Promise.allSettled`. stderr output uses fixed phrases keyed off `MigrateSkipReason` and the success log omits the account identifier entirely so consumer-supplied error text (and PII-shaped `account.id` values like emails) can't leak into logs.

#### `--user <ref>` and multi-user wiring

The account-touching attachers (`attachLogoutCommand` / `attachStatusCommand` / `attachTokenViewCommand` / `attachRefreshTokenViewCommand`) always attach `--user <ref>` on their subcommand. `attachLogoutCommand` threads the parsed ref to both `store.active(ref)` and `store.clear(ref)`; `attachStatusCommand` and `attachTokenViewCommand` call `store.active(ref)`; `attachRefreshTokenViewCommand` calls `store.activeBundle(ref)`. When `--user` is supplied but the relevant read returns `null`, each attacher throws `CliError('ACCOUNT_NOT_FOUND', …)` so the user sees a typed miss rather than `NOT_AUTHENTICATED` or a silent `✓ Logged out`. Single-user stores returning `null` for a non-matching ref is the supported way to feed this guard.

For pre-subcommand `--user` (`<cli> --user alice some-cmd`) that should apply to non-auth commands too, parse it globally and strip from argv before handing to Commander:

```ts
import { parseGlobalArgs, stripUserFlag } from '@todoist/cli-core'

const args = parseGlobalArgs(process.argv.slice(2))
console.log(args.user) // 'alice' | undefined

await program.parseAsync([
    process.argv[0],
    process.argv[1],
    ...stripUserFlag(process.argv.slice(2)),
])
```

Account-selection resolvers (env > `--user` > default > single-only > error), `account list`, and `account use` subcommands stay per-CLI for now — cli-core ships only the contract until at least one consumer has shipped these end-to-end.

`ACCOUNT_NOT_FOUND` is thrown by the account-touching attachers when `--user <ref>` was supplied but the relevant store read returned `null`. `NO_ACCOUNT_SELECTED` is reserved for consumer-thrown resolver failures (multiple accounts stored, no default, no `--user`); cli-core does not throw it itself.

A `TokenStore` MAY throw `CliError('AUTH_STORE_READ_FAILED', …)` from `active(ref)` or `activeBundle(ref)` when a matching record exists but the token itself can't be read (e.g. an OS keyring backing the store is offline). `attachLogoutCommand` catches this specific code on the explicit-ref path and proceeds with `clear(ref)` — local logout doesn't need the token, and the `revokeToken` hook is skipped because there's no token to send. Every other error from `active(ref)` (notably `ACCOUNT_NOT_FOUND` from a genuine ref miss, plus any consumer-thrown code) still propagates so a real miss isn't masked. Without `--user`, the logout pre-flight swallows any snapshot read failure so the local clear always runs. `attachStatusCommand`, `attachTokenViewCommand`, and `attachRefreshTokenViewCommand` propagate `AUTH_STORE_READ_FAILED` since they have no way to render or print without the token.

#### Custom `AuthProvider` (non-PKCE, non-DCR flows)

Implement `AuthProvider` directly for device code, magic-link, username / password, or any other flow not covered by `createPkceProvider` / `createDcrProvider`. The four hooks fire in this order during `runOAuthFlow`:

| Hook            | When                               | Purpose                                                                                                                                                                                                   |
| --------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prepare?`      | Before the callback server binds   | Pre-flight (e.g. DCR to mint a `client_id`). The returned `handshake` is threaded into every later hook.                                                                                                  |
| `authorize`     | After the callback server is up    | Build the URL the user opens. Returns the URL plus any handshake state needed at exchange (PKCE verifier, …).                                                                                             |
| `exchangeCode`  | After the browser callback fires   | Trade the `code` for an `accessToken`. May also return the server-granted `scope` (so `validateToken` records the authoritative scope) and optionally a fully-resolved `account` to skip `validateToken`. |
| `validateToken` | When `exchangeCode` had no account | Probe an authenticated endpoint to resolve the account. Receives `exchangeCode`'s `scope` as `scope`, to record what was actually granted.                                                                |

Skeleton:

```ts
import type { AuthProvider } from '@todoist/cli-core/auth'

const provider: AuthProvider<Account> = {
    async prepare({ redirectUri, flags }) {
        const { clientId } = await registerClient(redirectUri)
        return { handshake: { clientId } }
    },
    async authorize({ redirectUri, state, scopes, handshake }) {
        const url = buildAuthorizeUrl(handshake.clientId as string, redirectUri, state, scopes)
        return { authorizeUrl: url, handshake }
    },
    async exchangeCode({ code, redirectUri, handshake }) {
        const { access_token } = await postToken(handshake, code, redirectUri)
        return { accessToken: access_token }
    },
    async validateToken({ token }) {
        return probeUser(token)
    },
}
```

The `handshake` is shared mutable state across hooks. `runOAuthFlow` folds the runtime `flags` and `readOnly` values into the handshake before `exchangeCode` and `validateToken`, so resolvers see the same view they had at `authorize` time without you having to re-thread them.

#### Errors

Every failure in this subpath surfaces as a `CliError`:

| Code                         | Cause                                                                                                                                                                                                                      |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AUTH_OAUTH_FAILED`          | Provider returned `?error=...`, the flow was aborted via `signal`, or the callback server stopped before completion.                                                                                                       |
| `AUTH_CALLBACK_TIMEOUT`      | No valid callback within `timeoutMs` (default 3 minutes).                                                                                                                                                                  |
| `AUTH_PORT_BIND_FAILED`      | Could not bind any port in `[preferredPort, preferredPort + portFallbackCount]`, or `--callback-port` was out of range.                                                                                                    |
| `AUTH_DCR_FAILED`            | `createDcrProvider` registration failed (network error, non-`201`, non-JSON body, response missing `client_id`, or the `oauth4webapi` peer dep isn't installed).                                                           |
| `AUTH_TOKEN_EXCHANGE_FAILED` | Token endpoint network error, non-2xx response, non-JSON body, or missing `access_token`.                                                                                                                                  |
| `AUTH_STORE_WRITE_FAILED`    | `TokenStore.set` threw a non-`CliError`. (`CliError`s thrown from `set` propagate unchanged.)                                                                                                                              |
| `AUTH_REFRESH_UNAVAILABLE`   | `refreshAccessToken` or `refresh-token view` could not use a stored refresh token: no refresh token, missing bundle support, no provider hook, or missing refresh peer dependency.                                         |
| `AUTH_REFRESH_EXPIRED`       | The server rejected the stored refresh token (`invalid_grant`). Thrown by `refreshAccessToken`, and by `status` / `token` when wired with `refresh`. Re-login is the only recovery.                                        |
| `AUTH_REFRESH_TRANSIENT`     | Refresh failed for a retryable reason (5xx, network, non-JSON body, lock timeout). `status` / `token` with `refresh` only surface this once the stored access token has already expired; before that they fall back to it. |
| `NOT_AUTHENTICATED`          | `status` / `token` / `refresh-token view` ran with an empty `TokenStore` (and no `onNotAuthenticated` callback for `status`). Default message: `'Not signed in.'`.                                                         |
| `TOKEN_FROM_ENV`             | `attachTokenViewCommand` refused to print: `envVarName` was set and the env var is populated.                                                                                                                              |
| `NO_ACCOUNT_SELECTED`        | Reserved for consumer-thrown resolver failures when multiple accounts are stored without a default and no `--user` was supplied.                                                                                           |
| `ACCOUNT_NOT_FOUND`          | `logout` / `status` / `token` / `refresh-token view` were invoked with `--user <ref>` but the relevant store read returned `null`. Also reserved for consumer resolvers when a ref doesn't match any stored account.       |

The consumer's top-level error handler formats and exits.

#### Lower-level: `runOAuthFlow`

For custom Commander wiring (different command name, programmatic invocation, embedding in a non-Commander host) call `runOAuthFlow` directly with the same option set `attachLoginCommand` builds internally:

```ts
import { runOAuthFlow } from '@todoist/cli-core/auth'

const result = await runOAuthFlow({
    provider,
    store,
    scopes: ['read', 'write'],
    readOnly: false,
    flags: {},
    preferredPort: 54969,
    renderSuccess: () => `<html>...</html>`,
    renderError: (message) => `<html>${message}</html>`,
})
console.log(result.account)
```

Pass `signal` (an `AbortSignal`) to wire Ctrl-C cancellation; pass `timeoutMs`, `callbackPath`, or `callbackHost` to override the defaults (3 min / `/callback` / `127.0.0.1`).

#### PKCE primitives

For `AuthProvider` implementations that need RFC 7636 helpers without going through `createPkceProvider`:

- `generateVerifier({ length?, alphabet? })` — RFC 7636 verifier (43–128 chars, default 64). Pass a custom `alphabet` to match a specific server's canonicalisation (Todoist drops `.` and `~`).
- `deriveChallenge(verifier)` — `base64url(sha256(verifier))`, the S256 `code_challenge`.
- `generateState()` — 128-bit hex CSRF token suitable for the OAuth `state` parameter.
- `DEFAULT_VERIFIER_ALPHABET` — the 66-char RFC 7636 unreserved set.

## Development

```bash
npm install
npm run build
npm test
npm run check   # oxlint + oxfmt --check (PR gate)
npm run fix     # oxlint --fix + oxfmt
```

See [AGENTS.md](AGENTS.md) for project conventions, including the rule that this README is kept in sync with public API changes.

## License

MIT
