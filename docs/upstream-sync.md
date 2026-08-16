# Upstream sync for the Web/PWA fork

This fork tracks the original QMAI repository while keeping the Web/PWA and iPad adaptations intact.

- Original upstream: `Mochocyang/QMAI`
- Web/PWA fork: `Caya384/QMAI`
- Protected target branch: `main`

## How updates flow

1. The `Safe upstream sync` workflow runs on a daily schedule and can also be started manually from GitHub Actions.
2. The workflow checks whether `Mochocyang/QMAI:main` has commits that are not already in `Caya384/QMAI:main`.
3. When new upstream commits exist, the workflow creates a branch named `upstream-sync/<run_id>` from the fork's `main`.
4. It merges `upstream/main` into that branch with a normal merge commit. It never force-pushes and never writes directly to `main`.
5. If Git reports merge conflicts, the workflow stops. It uploads a conflict report listing the conflicted files and leaves the deployed Web/PWA version untouched.
6. If the merge is clean, the workflow installs dependencies and runs the Web/PWA safety checks, TypeScript typecheck, GitHub Pages production build, and related tests.
7. Only after those checks pass does it push the sync branch and open a pull request back to `main`.
8. Merging that pull request updates the Web/PWA branch history and triggers the Pages deployment workflow.

## What is protected

The sync workflow includes `npm run check:web-pwa`, which verifies that key Web/PWA adaptations still exist after merging upstream:

- GitHub Pages uses the official Pages artifact deployment workflow instead of a `gh-pages` branch.
- Vite keeps the `GITHUB_PAGES=true` `/QMAI/` base path.
- The PWA manifest, service worker, home-screen icons, and Web project storage files exist.
- Browser builds keep IndexedDB filesystem/storage fallbacks.
- Desktop-only Tauri, local CLI, and stdio MCP paths remain guarded from Web/PWA execution.

If a future upstream change removes or bypasses one of these guards, the workflow fails before a sync PR is created. The current deployed site remains unchanged.

## Manual recovery

When the workflow stops on conflicts or Web/PWA guard failures, use the workflow summary and uploaded artifacts to identify the files that need attention. Resolve the conflict on a normal branch, keep the Web/PWA behavior, run the same checks locally or in CI, and then open a pull request to `main`.
