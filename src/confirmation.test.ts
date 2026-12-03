import chalk from 'chalk'
import { beforeEach, describe, expect, it } from 'vitest'
import { previewUnlessConfirmed, printDryRun, requireConfirmation } from './confirmation.js'
import { CliError } from './errors.js'
import { captureConsole } from './testing/index.js'

const COMMAND = 'td project delete'
const WARNING = 'Its tasks are deleted with it.'

beforeEach(() => {
    chalk.level = 0
})

function lines(spy: ReturnType<typeof captureConsole>): unknown[] {
    return spy.mock.calls.map((call) => call[0])
}

describe('requireConfirmation', () => {
    it.each([
        ['--json', { json: true }],
        ['--quiet', { quiet: true }],
    ])('throws CONFIRMATION_REQUIRED under %s without --yes or --dry-run', (_flag, options) => {
        let thrown: unknown
        try {
            requireConfirmation(options, { command: COMMAND, hints: [WARNING] })
        } catch (error) {
            thrown = error
        }

        expect(thrown).toBeInstanceOf(CliError)
        expect(thrown).toMatchObject({
            code: 'CONFIRMATION_REQUIRED',
            message: 'Pass --yes to execute td project delete, or --dry-run to preview it.',
            hints: [WARNING],
        })
    })

    it.each([
        ['--json --yes', { json: true, yes: true }],
        ['--json --dry-run', { json: true, dryRun: true }],
        ['--quiet --yes', { quiet: true, yes: true }],
        ['--quiet --dry-run', { quiet: true, dryRun: true }],
        ['human output without --yes', {}],
    ])('lets %s through', (_flags, options) => {
        expect(() => requireConfirmation(options, { command: COMMAND })).not.toThrow()
    })

    it('leaves hints unset when none are given', () => {
        expect(() => requireConfirmation({ json: true }, { command: COMMAND })).toThrow(
            expect.objectContaining({ code: 'CONFIRMATION_REQUIRED', hints: undefined }),
        )
    })
})

describe('previewUnlessConfirmed', () => {
    const preview = {
        command: COMMAND,
        action: 'delete project',
        summary: 'Would delete project: Inbox (id:6X7rM8997g3RQmvh)',
        notes: [WARNING],
        details: { Project: 'Inbox', ID: '6X7rM8997g3RQmvh', Parent: undefined },
    }

    it('with --yes prints nothing and lets the write go ahead', () => {
        const spy = captureConsole()

        expect(previewUnlessConfirmed({ yes: true }, preview)).toBe(false)
        expect(previewUnlessConfirmed({ yes: true, json: true }, preview)).toBe(false)
        expect(spy).not.toHaveBeenCalled()
    })

    it('without --yes prints the summary, the notes and how to confirm', () => {
        const spy = captureConsole()

        expect(previewUnlessConfirmed({}, preview)).toBe(true)
        expect(lines(spy)).toEqual([
            'Would delete project: Inbox (id:6X7rM8997g3RQmvh)',
            'Its tasks are deleted with it.',
            'Use --yes to confirm.',
        ])
    })

    it('without notes prints only the summary and how to confirm', () => {
        const spy = captureConsole()

        previewUnlessConfirmed({}, { ...preview, notes: undefined })

        expect(lines(spy)).toEqual([
            'Would delete project: Inbox (id:6X7rM8997g3RQmvh)',
            'Use --yes to confirm.',
        ])
    })

    it('with --dry-run prints the dry-run preview, even with --yes', () => {
        const spy = captureConsole()

        expect(previewUnlessConfirmed({ dryRun: true, yes: true }, preview)).toBe(true)
        expect(lines(spy)).toEqual([
            '[dry-run] Would delete project:',
            '  Project: Inbox',
            '  ID: 6X7rM8997g3RQmvh',
            'Run without --dry-run to execute.',
        ])
    })

    it('with --quiet --dry-run prints the dry-run preview it was asked for', () => {
        const spy = captureConsole()

        expect(previewUnlessConfirmed({ dryRun: true, quiet: true }, preview)).toBe(true)
        expect(lines(spy)).toEqual([
            '[dry-run] Would delete project:',
            '  Project: Inbox',
            '  ID: 6X7rM8997g3RQmvh',
            'Run without --dry-run to execute.',
        ])
    })

    it('with --dry-run --json prints one JSON preview envelope', () => {
        const spy = captureConsole()

        expect(previewUnlessConfirmed({ dryRun: true, json: true }, preview)).toBe(true)
        expect(spy).toHaveBeenCalledTimes(1)
        expect(JSON.parse(String(spy.mock.calls[0][0]))).toEqual({
            status: 'preview',
            command: 'td project delete',
            messages: [
                'Would delete project: Inbox (id:6X7rM8997g3RQmvh)',
                'Its tasks are deleted with it.',
            ],
        })
    })

    it.each([
        ['--json', { json: true }],
        ['--quiet', { quiet: true }],
    ])(
        'under %s without --yes throws CONFIRMATION_REQUIRED with the notes as hints',
        (_flag, options) => {
            const spy = captureConsole()

            expect(() => previewUnlessConfirmed(options, preview)).toThrow(
                expect.objectContaining({
                    code: 'CONFIRMATION_REQUIRED',
                    message: 'Pass --yes to execute td project delete, or --dry-run to preview it.',
                    hints: [WARNING],
                }),
            )
            expect(spy).not.toHaveBeenCalled()
        },
    )
})

describe('printDryRun', () => {
    it('prints the action, one indented row per defined detail, and how to execute', () => {
        const spy = captureConsole()

        printDryRun('archive section', {
            Section: 'Later',
            ID: '6Jf8VQXxpwv56VQ7',
            Note: undefined,
        })

        expect(lines(spy)).toEqual([
            '[dry-run] Would archive section:',
            '  Section: Later',
            '  ID: 6Jf8VQXxpwv56VQ7',
            'Run without --dry-run to execute.',
        ])
    })

    it('indents the continuation lines of a multi-line value under its row', () => {
        const spy = captureConsole()

        printDryRun('add comment', { Content: 'First line\nSecond line\nThird line' })

        expect(lines(spy)).toEqual([
            '[dry-run] Would add comment:',
            '  Content: First line',
            '    Second line',
            '    Third line',
            'Run without --dry-run to execute.',
        ])
    })

    it('prints only the action and the footer without details', () => {
        const spy = captureConsole()

        printDryRun('clear status')

        expect(lines(spy)).toEqual([
            '[dry-run] Would clear status:',
            'Run without --dry-run to execute.',
        ])
    })
})
