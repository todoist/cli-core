import chalk from 'chalk'
import { CliError } from './errors.js'
import { formatJson } from './json.js'

export type ConfirmationErrorCode = 'CONFIRMATION_REQUIRED'

/**
 * The flags that decide whether a destructive command runs, previews or
 * refuses. `quiet` is the CLI's own `--quiet`, which the caller reads from
 * its global args store.
 */
export type ConfirmationOptions = {
    yes?: boolean
    dryRun?: boolean
    json?: boolean
    quiet?: boolean
}

export type ConfirmationPreview = {
    /** The command as typed, such as `td project delete`. */
    command: string
    /** Completes the dry-run header `[dry-run] Would <action>:`. */
    action: string
    /** One line saying what would happen, such as `Would delete project: Inbox (id:1)`. */
    summary: string
    /**
     * Lines shown after the summary, such as what breaks once the write goes
     * through. They also become the JSON preview's extra messages and the
     * hints on `CONFIRMATION_REQUIRED`.
     */
    notes?: string[]
    /** The rows of the dry-run preview. */
    details?: Record<string, string | undefined>
}

/**
 * Refuse a destructive command that would print a preview where its result
 * belongs.
 *
 * Under `--json` the output is parsed, and under `--quiet` it is only the
 * bare result, so a preview printed in its place would be read as the
 * result. A missing `--yes` there throws `CONFIRMATION_REQUIRED` instead.
 * `--dry-run` asks for the preview, so it passes. Call this before any API
 * request, so a refused run sends nothing.
 */
export function requireConfirmation(
    options: ConfirmationOptions,
    { command, hints }: { command: string; hints?: string[] },
): void {
    if ((options.json || options.quiet) && !options.yes && !options.dryRun) {
        throw new CliError(
            'CONFIRMATION_REQUIRED',
            `Pass --yes to execute ${command}, or --dry-run to preview it.`,
            { hints },
        )
    }
}

/**
 * Print a preview instead of running a destructive command, unless `--yes`
 * confirms it. Returns `true` when it printed a preview, so the caller
 * returns without writing:
 *
 * - `--dry-run --json`: one `{ status: "preview", command, messages }` object
 * - `--dry-run` (with or without `--yes` or `--quiet`): the
 *   {@link printDryRun} preview
 * - no `--yes`: the summary, the notes and `Use --yes to confirm.`
 *
 * Under `--json` or `--quiet` without `--yes` it throws, as
 * {@link requireConfirmation} does. Call that first, before any API request,
 * and this once the entity is resolved and can be named.
 */
export function previewUnlessConfirmed(
    options: ConfirmationOptions,
    preview: ConfirmationPreview,
): boolean {
    const { command, action, summary, notes, details } = preview
    requireConfirmation(options, { command, hints: notes })

    if (options.dryRun) {
        if (options.json) {
            console.log(
                formatJson({ status: 'preview', command, messages: [summary, ...(notes ?? [])] }),
            )
        } else {
            printDryRun(action, details)
        }
        return true
    }

    if (!options.yes) {
        console.log(summary)
        for (const note of notes ?? []) console.log(note)
        console.log('Use --yes to confirm.')
        return true
    }

    return false
}

/**
 * Print the standard `--dry-run` preview: a `[dry-run] Would <action>:`
 * header, one `  Key: value` row per defined detail (continuation lines of a
 * multi-line value indented under it), and how to run it for real.
 */
export function printDryRun(
    action: string,
    details: Record<string, string | undefined> = {},
): void {
    console.log(chalk.yellow(`[dry-run] Would ${action}:`))
    for (const [key, value] of Object.entries(details)) {
        if (value === undefined) continue
        const [firstLine, ...rest] = value.split('\n')
        console.log(`  ${key}: ${firstLine}`)
        for (const line of rest) console.log(`    ${line}`)
    }
    console.log(chalk.dim('Run without --dry-run to execute.'))
}
