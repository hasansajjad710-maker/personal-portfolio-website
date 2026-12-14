# Git Workflow

## Branches
- `main`: production. Auto-deployed to GitHub Pages. Protected.
- `develop`: integration branch.
- `feature/<name>`, `fix/<name>`, `docs/<name>`: short-lived branches cut from `develop`.

## Day-to-day flow
1. `git checkout develop && git pull`
2. `git checkout -b feature/add-blog-section`
3. Make small commits using Conventional Commits, e.g. `feat: add blog section`, `fix: nav overflow on mobile`.
4. `git push -u origin feature/add-blog-section`
5. Open a PR into `develop`. CI must pass. Squash-merge.
6. When ready to release, open a PR `develop` -> `main`. Merge triggers deployment.
7. Tag releases: `git tag -a v1.1.0 -m "Add blog" && git push --tags`

## Commit types
feat, fix, docs, style, refactor, perf, test, chore

## Team rules
- Nobody commits directly to `main` or `develop`.
- Every PR needs at least one review from another member.
- Link each PR to an issue (`Closes #n`).
- Never commit passwords, keys, addresses or ID numbers.
- Credit outside images and code in `docs/credits.md`.
