#!/usr/bin/env bash
# Usage: ./setup-git.sh <github-2601780-afk> [personal-portfolio]
set -e
USER_NAME="${1:2601780-afk}"
REPO="${2:-portfolio-website}"
git init -b main
git add .
git commit -m "chore: initial commit"
git branch develop
if command -v gh >/dev/null 2>&1; then
  gh repo create "$USER_NAME/$REPO" --public --source=. --remote=origin --push
  git push -u origin develop
  gh api -X POST "repos/$USER_NAME/$REPO/pages" -f build_type=workflow || true
else
  git remote add origin "https://github.com/$USER_NAME/$REPO.git"
  echo "Create an empty repo '$REPO' on GitHub, then run:"
  echo "  git push -u origin main && git push -u origin develop"
fi
echo "Then: Settings > Pages > Source = GitHub Actions."
echo "Optional: Settings > Branches > protect main (require PR + CI)."
