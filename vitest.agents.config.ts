import { configDefaults, defineConfig } from 'vitest/config'
import { clearGitEnv } from './.agents/scripts/lib/git.ts'

// The agent tooling's tests: `npm run test:agents`. They test the hooks, the guard and verify, none
// of which ship, so they stay out of `npm test`, which publishing runs. CI runs them on every pull
// request, and `npm run verify` when something they read changed.

// These tests run git and the git hooks, and git exports GIT_DIR and friends to hooks (from a linked
// worktree, at least). Left in place, the git commands the tests run would act on this repository
// instead of their temp ones. Workers inherit this process's environment.
clearGitEnv()

export default defineConfig({
    test: {
        include: ['.agents/scripts/**/*.test.ts'],
        // Checks what the published package contains, so `npm test` runs it (vitest.config.ts).
        exclude: [...configDefaults.exclude, '.agents/scripts/package-contents.test.ts'],
    },
})
