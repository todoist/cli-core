process.env.TZ = 'UTC'

import { defineConfig } from 'vitest/config'
import { clearGitEnv } from './.agents/scripts/lib/git.ts'

// `npm test` runs inside the pre-push hook, and git exports GIT_DIR and friends to hooks (from a
// linked worktree, at least). Left in place, the git commands the extension tests run would act on
// this repository instead of their temp ones. Workers inherit this process's environment.
clearGitEnv()

export default defineConfig({
    test: {
        globals: true,
        root: 'src',
        // The package's own tests, which publishing runs (`prepublishOnly`). The agent tooling's
        // tests run with `npm run test:agents` (vitest.agents.config.ts). The one exception checks
        // what the published package contains, so it is a test of what ships.
        include: ['**/*.test.ts', '../.agents/scripts/package-contents.test.ts'],
        restoreMocks: true,
    },
})
