#!/usr/bin/env bash
# Delete all local and remote (origin) branches except the protected ones: main and dev.
#
# Usage:
#   ./scripts/delete-branches.sh [--dry-run] [--local-only] [--yes]
#
# Options:
#   --dry-run      Show what would be deleted without deleting anything
#   --local-only   Only delete local branches (leave origin untouched)
#   --yes, -y      Skip the confirmation prompt
#   -h, --help     Show this help

set -euo pipefail

PROTECTED=("main" "dev")
REMOTE="origin"
DRY_RUN=false
LOCAL_ONLY=false
ASSUME_YES=false

usage() {
  sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//'
}

while (($#)); do
  case "$1" in
    --dry-run) DRY_RUN=true ;;
    --local-only) LOCAL_ONLY=true ;;
    --yes|-y) ASSUME_YES=true ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage >&2; exit 1 ;;
  esac
  shift
done

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || {
  echo "Error: this must be run inside a git repository." >&2
  exit 1
}

is_protected() {
  local branch="$1" keep
  for keep in "${PROTECTED[@]}"; do
    [[ "$branch" == "$keep" ]] && return 0
  done
  return 1
}

if [[ "$DRY_RUN" == false ]] && [[ -n "$(git status --porcelain)" ]]; then
  echo "Error: uncommitted changes detected. Commit or stash them first." >&2
  exit 1
fi

current="$(git branch --show-current)"

# Cannot delete the currently checked-out branch, so move to a protected one first.
if ! is_protected "$current"; then
  fallback="main"
  if ! git show-ref --verify --quiet "refs/heads/main"; then
    fallback="dev"
  fi
  echo "Moving off '$current' onto '$fallback'."
  if [[ "$DRY_RUN" == true ]]; then
    echo "[dry-run] git checkout $fallback"
  else
    git checkout "$fallback"
  fi
fi

local_branches=()
while IFS= read -r branch; do
  [[ -z "$branch" ]] && continue
  if ! is_protected "$branch" && [[ "$branch" != "$current" ]]; then
    local_branches+=("$branch")
  fi
done < <(git for-each-ref --format='%(refname:short)' refs/heads)

remote_branches=()
if [[ "$LOCAL_ONLY" == false ]] && git remote get-url "$REMOTE" >/dev/null 2>&1; then
  git fetch --prune "$REMOTE"
  default_remote="$(git symbolic-ref --quiet --short "refs/remotes/$REMOTE/HEAD" 2>/dev/null || true)"
  default_remote="${default_remote#"$REMOTE"/}"
  while IFS= read -r ref; do
    [[ -z "$ref" ]] && continue
    branch="${ref#"$REMOTE"/}"
    [[ "$ref" == "$REMOTE" || "$ref" == "$REMOTE/HEAD" || "$branch" == "HEAD" ]] && continue
    if ! is_protected "$branch" && [[ "$branch" != "$default_remote" ]]; then
      remote_branches+=("$branch")
    fi
  done < <(git for-each-ref --format='%(refname:short)' "refs/remotes/$REMOTE")
fi

if ((${#local_branches[@]} == 0)) && ((${#remote_branches[@]} == 0)); then
  echo "Nothing to delete; only protected branches remain."
  exit 0
fi

echo "Protected branches: ${PROTECTED[*]}"
if ((${#local_branches[@]} > 0)); then
  echo "Local branches to delete:"
  printf '  - %s\n' "${local_branches[@]}"
fi
if ((${#remote_branches[@]} > 0)); then
  echo "Remote ($REMOTE) branches to delete:"
  printf '  - %s\n' "${remote_branches[@]}"
fi

if [[ "$DRY_RUN" == true ]]; then
  echo "Dry run complete; nothing was deleted."
  exit 0
fi

if [[ "$ASSUME_YES" == false ]]; then
  read -r -p "Delete these branches? [y/N] " answer
  [[ "$answer" =~ ^[Yy]([Ee][Ss])?$ ]] || { echo "Aborted."; exit 0; }
fi

if ((${#local_branches[@]} > 0)); then
  for branch in "${local_branches[@]}"; do
    echo "Deleting local branch: $branch"
    git branch -D "$branch"
  done
fi

if ((${#remote_branches[@]} > 0)); then
  for branch in "${remote_branches[@]}"; do
    echo "Deleting remote branch: $REMOTE/$branch"
    git push "$REMOTE" --delete "$branch"
  done
fi

echo "Done. Remaining local branches:"
git branch
