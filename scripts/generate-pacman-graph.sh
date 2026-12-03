#!/usr/bin/env bash
#
# generate-pacman-graph.sh
#
# Regenerates the Pac-Man contribution graph SVGs for the Hardik-Sankhla
# GitHub profile README and pushes them to the `output` branch, entirely
# locally — no GitHub Actions / billing required.
#
# Intended to run once daily via cron. It only commits + pushes when the
# generated graph actually changed (e.g. new contributions), so quiet days
# produce no noise.
#
# Repo:   /home/hardik-sankhla/profile-repo  (Hardik-Sankhla/Hardik-Sankhla)
# Output: output/pacman-contribution-graph.svg        (light theme)
#         output/pacman-contribution-graph-dark.svg   (dark theme)
#
# The profile README (README.md / profile/README.md) already references
#   https://raw.githubusercontent.com/Hardik-Sankhla/Hardik-Sankhla/output/pacman-contribution-graph{,-dark}.svg
# so pushing to the `output` branch is all that's needed to refresh the page.
set -euo pipefail

REPO="/home/hardik-sankhla/profile-repo"
GRAPH_TOOL_DIR="$REPO/scripts/pacman-graph"
USERNAME="Hardik-Sankhla"
TODAY="$(date +%F)"
LOG="$REPO/scripts/pacman-graph/cron.log"

log() { printf '[%s] %s\n' "$(date '+%F %T')" "$*" | tee -a "$LOG"; }

cd "$REPO"

# Keep main + the local output ref in sync (no-op if already current;
# non-fatal so a transient network hiccup doesn't abort the run).
git pull --ff-only origin main >/dev/null 2>&1 || log "warn: main pull skipped"
git fetch origin output:output >/dev/null 2>&1 || log "warn: output fetch skipped"

# Worktree at the output branch keeps main's working tree undisturbed.
WT="$(mktemp -d)/pacman-wt"
trap 'rm -rf "$WT"' EXIT

if git rev-parse --verify --quiet output >/dev/null 2>&1; then
  git worktree add --detach --force "$WT" output >/dev/null 2>&1 \
    || git worktree add --detach "$WT" output >/dev/null
else
  git worktree add --detach "$WT" origin/output >/dev/null
fi

cd "$WT"

# Generate both theme SVGs with the pinned local package.
"$GRAPH_TOOL_DIR/node_modules/.bin/pacman-contribution-graph" \
  --game pacman --platform github --username "$USERNAME" \
  --gameTheme github --output pacman-contribution-graph.svg >/dev/null
"$GRAPH_TOOL_DIR/node_modules/.bin/pacman-contribution-graph" \
  --game pacman --platform github --username "$USERNAME" \
  --gameTheme github-dark --output pacman-contribution-graph-dark.svg >/dev/null

# Commit + push only when the graph changed.
git add pacman-contribution-graph.svg pacman-contribution-graph-dark.svg
if git diff --cached --quiet; then
  log "Pac-Man graph unchanged ($TODAY); nothing to push"
else
  git -c user.name="Hardik Sankhla" -c user.email="Hardik-Sankhla@users.noreply.github.com" \
    commit -m "chore: update Pac-Man contribution graph $TODAY [skip ci]" >/dev/null
  git push origin HEAD:output >/dev/null
  log "Pac-Man graph updated and pushed to output branch ($TODAY)"
fi
