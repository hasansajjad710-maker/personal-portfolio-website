#!/usr/bin/env bash
# Usage: ./setup-git.sh <github-username> [repo-name]
# Example: ./setup-git.sh hasansajjad710-maker personal-portfolio-website
set -e
USER_NAME="${1:?Usage: ./setup-git.sh <github-username> [repo-name]}"
REPO="${2:-portfolio-website}"

# Only create the local repository if this folder is not one already.
if [ ! -d .git ]; then
  git init -b main
  git add .
  git commit -m "chore: initial commit"
  git branch develop
fi

if command -v gh >/dev/null 2>&1; then
  gh repo create "$USER_NAME/$REPO" --public --source=. --remote=origin --push
  git push -u origin --all
  gh api -X POST "repos/$USER_NAME/$REPO/pages" -f build_type=workflow || true
else
  git remote add origin "https://github.com/$USER_NAME/$REPO.git"
  echo "Create an empty repo '$REPO' on GitHub, then run:"
  echo "  git push -u origin --all"
fi
echo "Then: Settings > Pages > Source = GitHub Actions."
echo "Optional: Settings > Branches > protect main (require PR + CI)."
