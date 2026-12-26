#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
owner=rabbycse
repo="$owner/$owner.github.io"
remote="https://github.com/$repo.git"
command -v gh >/dev/null || { echo "Install GitHub CLI first: brew install gh"; exit 1; }
command -v git >/dev/null || { echo "Install Git first."; exit 1; }
if ! gh auth status --hostname github.com >/dev/null 2>&1; then
  gh auth login --hostname github.com --git-protocol https --web
fi
login="$(gh api user --jq .login)"
if [[ "$login" != "$owner" ]]; then
  echo "Wrong account: $login. Sign in as $owner before trying again."
  exit 1
fi
gh auth setup-git
echo "This publishes the portfolio, photos and provided CV to a public repository."
read -r -p "Continue publishing to $repo? [y/N] " answer
[[ "$answer" == y || "$answer" == Y ]] || exit 0
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git init -b main
fi
if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "$remote"
elif [[ "$(git remote get-url origin)" != "$remote" ]]; then
  echo "Existing origin is different. Stopping to protect your repositories."; exit 1
fi
if [[ "$(git branch --show-current)" != main ]]; then
  echo "Please switch to main first. Stopping."; exit 1
fi
git config --local user.name "Rabby Hasan"
git config --local user.email "157525346+rabbycse@users.noreply.github.com"
git add .
if ! git diff --cached --quiet; then
  git commit -m "Publish professional portfolio"
fi
if ! gh repo view "$repo" >/dev/null 2>&1; then
  gh repo create "$repo" --public --description "Personal portfolio | AI, machine learning & software development"
fi
if [[ "$(gh repo view "$repo" --json visibility --jq .visibility)" != PUBLIC ]]; then
  echo "Repository is not public. Stopping without changing its visibility."; exit 1
fi
# No force push: preserves any pre-existing history.
git push -u origin main
if ! gh api "repos/$repo/pages" >/dev/null 2>&1; then
  gh api --method POST "repos/$repo/pages" -f build_type=workflow >/dev/null
elif [[ "$(gh api "repos/$repo/pages" --jq .build_type)" != workflow ]]; then
  gh api --method PUT "repos/$repo/pages" -f build_type=workflow >/dev/null
fi
# A first push can race Pages setup. Explicitly trigger after setup.
gh workflow run pages.yml --repo "$repo" --ref main
echo "Deployment requested. Check https://github.com/$repo/actions"
echo "Expected website: https://$owner.github.io/"
