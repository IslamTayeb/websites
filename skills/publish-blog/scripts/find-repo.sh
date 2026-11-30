#!/usr/bin/env bash
# Print the path of the websites repo, cloning it when this machine has none,
# and fast-forward main. Progress goes to stderr; stdout is only the path.
set -euo pipefail

REMOTE="https://github.com/IslamTayeb/websites.git"
repo=""

for candidate in \
  "${WEBSITES_REPO:-}" \
  "$HOME/Documents/GitHub/websites" \
  "$HOME/websites" \
  "$HOME/code/websites" \
  "$HOME/projects/websites"; do
  if [ -n "$candidate" ] && [ -d "$candidate/.git" ] && [ -d "$candidate/imt/posts" ]; then
    repo="$candidate"
    break
  fi
done

if [ -z "$repo" ]; then
  repo="$HOME/websites"
  echo "No websites checkout found; cloning to $repo" >&2
  if command -v gh >/dev/null 2>&1; then
    gh repo clone IslamTayeb/websites "$repo" >&2
  else
    git clone "$REMOTE" "$repo" >&2
  fi
fi

cd "$repo"

branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$branch" != "main" ]; then
  echo "websites repo at $repo is on '$branch', not main. Not switching." >&2
  exit 2
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "websites repo at $repo has uncommitted changes:" >&2
  git status --short >&2
  exit 3
fi

git pull --ff-only origin main >&2

echo "$repo"
