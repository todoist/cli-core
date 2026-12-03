import { spawn } from 'node:child_process'
import { createWriteStream, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { cleanGitEnv, git } from './git.ts'
import { clearVerified, readVerified, safeName, stateDir, writeVerified } from './state.ts'
import {
    changedSince,
    classify,
    codeFingerprint,
    fingerprintChanges,
    needsChecks,
    snapshot,
} from './tree.ts'

export type Step = {
    name: string
    command: string
    args: string[]
    /** Runs only after this step has passed. Steps without one start together. */
    after?: string
    /** Starts only after these steps have finished, passed or not: they share files on disk. */
    waitFor?: string[]
    /**
     * Runs only when a path changed since the base starts with one of these, or a file was deleted
     * or renamed (the agent docs may name it). With nothing changed it runs, as every step does. CI
     * runs the step on every pull request regardless.
     */
    onlyWhenChanged?: string[]
    env?: Record<string, string>
}

export type VerifyOptions = {
    root: string
    steps: Step[]
    /** Where the branch left the default branch; undefined when there is no default branch. */
    base: string | undefined
    baseName?: string
    out?: (line: string) => void
}

export type VerifyResult = { ok: boolean; recorded: boolean }

const LOG_TAIL_LINES = 30

export async function runVerify(options: VerifyOptions): Promise<VerifyResult> {
    const { root, steps, base, baseName = 'main', out = console.log } = options

    // Undefined without a base: with nothing to compare against, every step runs.
    let changes: string[] | undefined
    if (base === undefined) {
        out(`No ${baseName} branch found, so checking the whole tree.`)
    } else {
        changes = changedSince(root, base)
        const kinds = new Set(
            changes.map((path) => (needsChecks(root, path) ? 'code' : classify(path))),
        )
        if (changes.length > 0 && !kinds.has('code')) {
            // Docs and CI config are still formatted, and CI checks that, so the format step runs.
            const format = steps.find((step) => step.name === 'format')
            if (format && !(await runStep(root, format, logDirFor(root), out))) {
                return { ok: false, recorded: false }
            }
            // Docs count by name in the fingerprint, so an added or removed doc makes an earlier
            // pass describe a different tree.
            const earlier = readVerified(root)
            if (earlier && earlier.fingerprint !== codeFingerprint(snapshot(root)))
                clearVerified(root)
            const checked = format ? 'only their formatting was checked' : 'nothing to check'
            if (kinds.has('unchecked')) {
                const unchecked = changes.filter((path) => classify(path) === 'unchecked')
                out(`No local check reads what changed since ${baseName}: ${unchecked.join(', ')}.`)
                out(`CI is the only check for these; ${checked}. Nothing recorded.`)
            } else {
                out(`Only docs changed since ${baseName}: ${checked}. Nothing recorded.`)
            }
            return { ok: true, recorded: false }
        }
        if (changes.length === 0) out(`No changes since ${baseName}; checking the tree anyway.`)
    }

    // From here the checks run, so a run that does not end in a pass must not leave an earlier
    // pass behind. (A docs-only run returns above: edited docs leave the fingerprint as it was,
    // so an earlier pass for the same tree is still valid.)
    clearVerified(root)
    const before = snapshot(root)

    const passed = await runSteps(root, steps, { changes, baseName }, logDirFor(root), out)
    if (!passed) return { ok: false, recorded: false }

    const after = snapshot(root)
    const fingerprint = codeFingerprint(after)
    if (fingerprint !== codeFingerprint(before)) {
        const changed = fingerprintChanges(before, after)
        out(`Files changed during the run: ${changed.join(', ')}. Nothing recorded; run it again.`)
        return { ok: false, recorded: false }
    }

    const head = git(root, ['rev-parse', 'HEAD'])
    writeVerified(root, {
        fingerprint,
        head: head.ok ? head.stdout.trim() : 'none',
        at: new Date().toISOString(),
    })
    out(`Verified. Recorded fingerprint ${fingerprint.slice(0, 12)}.`)
    return { ok: true, recorded: true }
}

function logDirFor(root: string): string {
    const dir = join(stateDir(root), 'logs')
    mkdirSync(dir, { recursive: true })
    return dir
}

/** Whether a step with `onlyWhenChanged` has nothing to read in these changes. */
function nothingToRead(root: string, step: Step, changes: string[] | undefined): boolean {
    const prefixes = step.onlyWhenChanged
    // With nothing changed, verify checks the whole tree, so every step runs.
    if (!prefixes || changes === undefined || changes.length === 0) return false
    // A path gone from disk was deleted or renamed, and the agent docs may name it.
    if (changes.some((path) => !existsSync(join(root, path)))) return false
    return !changes.some((path) => prefixes.some((prefix) => path.startsWith(prefix)))
}

async function runSteps(
    root: string,
    steps: Step[],
    since: { changes: string[] | undefined; baseName: string },
    logDir: string,
    out: (line: string) => void,
): Promise<boolean> {
    const results = new Map<string, Promise<boolean>>()
    const start = (step: Step): Promise<boolean> => {
        const existing = results.get(step.name)
        if (existing) return existing
        // A skipped step counts as passed, so the steps after it still run.
        if (nothingToRead(root, step, since.changes)) {
            out(
                `- ${step.name} skipped: nothing it reads changed since ${since.baseName}; CI runs it on every pull request`,
            )
            const skipped = Promise.resolve(true)
            results.set(step.name, skipped)
            return skipped
        }
        const find = (name: string) => {
            const found = steps.find((s) => s.name === name)
            if (!found) throw new Error(`step ${step.name} runs after unknown ${name}`)
            return found
        }
        const dependency = step.after ? find(step.after) : undefined
        const waits = (step.waitFor ?? []).map(find)
        const result = Promise.all([
            dependency ? start(dependency) : Promise.resolve(true),
            ...waits.map(start),
        ]).then(([ready]) => {
            if (ready) return runStep(root, step, logDir, out)
            out(`- ${step.name} skipped: ${step.after} failed`)
            return false
        })
        results.set(step.name, result)
        return result
    }
    const outcomes = await Promise.all(steps.map(start))
    return outcomes.every(Boolean)
}

function runStep(
    root: string,
    step: Step,
    logDir: string,
    out: (line: string) => void,
): Promise<boolean> {
    const logPath = join(logDir, `${safeName(step.name)}.log`)
    const log = createWriteStream(logPath)
    const startedAt = Date.now()
    return new Promise((resolve) => {
        const child = spawn(step.command, step.args, {
            cwd: root,
            env: { ...cleanGitEnv(), ...step.env },
            stdio: ['ignore', 'pipe', 'pipe'],
        })
        child.stdout.pipe(log, { end: false })
        child.stderr.pipe(log, { end: false })
        let finished = false
        const finish = (code: number | null, error?: Error) => {
            if (finished) return
            finished = true
            if (error) log.write(`\n${error.message}\n`)
            log.end(() => {
                const seconds = ((Date.now() - startedAt) / 1000).toFixed(1)
                if (code === 0) {
                    out(`✓ ${step.name} (${seconds}s)`)
                    resolve(true)
                    return
                }
                const lines = readFileSync(logPath, 'utf8').trimEnd().split('\n')
                out(`✗ ${step.name} (${error ? error.message : `exit ${code}`}, ${seconds}s)`)
                for (const line of lines.slice(-LOG_TAIL_LINES)) out(`    ${line}`)
                out(`    full log: ${relative(process.cwd(), logPath) || logPath}`)
                resolve(false)
            })
        }
        child.on('error', (error) => finish(null, error))
        child.on('close', (code) => finish(code))
    })
}
