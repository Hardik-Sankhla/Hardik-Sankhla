#!/usr/bin/env bash
#
# maintain-github.sh
#
# 100% FREE, fully autonomous maintenance for Hardik-Sankhla/Hardik-Sankhla.
# Replaces every billing-dependent GitHub Actions workflow with local cron:
#
#   1. sync-profile-readme.mjs → profile/README.md → README.md
#   2. Pac-Man graph           → output/pacman-contribution-graph{,-dark}.svg  (output branch)
#   3. Commit + push main      → keeps repo README current
#   4. Commit + push output    → fresh Pac-Man graph on the profile README
#
# The profile README (README.md / profile/README.md) already references
#   https://raw.githubusercontent.com/Hardik-Sankhla/Hardik-Sankhla/output/pacman-contribution-graph{,-dark}.svg
# so pushing to the `output` branch is all that's needed to refresh the image.
#
# Zero GitHub Actions, zero Vercel, zero GitHub Pages, zero credit card.
# Runs daily via cron.
#
set -euo pipefail

REPO="/home/hardik-sankhla/profile-repo"
LOG_DIR="$REPO/scripts/maintain-github"
LOG="$LOG_DIR/cron.log"
TODAY="$(date +%F)"

mkdir -p "$LOG_DIR"

log() { printf '[%s] %s\n' "$(date '+%F %T')" "$*" | tee -a "$LOG"; }

cd "$REPO"

# ---- 0. Sync main + fetch output ref (fast-forward only; non-fatal on hiccups) ----
git pull --ff-only origin main >/dev/null 2>&1 || log "warn: main pull skipped"
git fetch origin output:output >/dev/null 2>&1 || log "warn: output fetch skipped"

# ---- 0b. Add cache-busting ?v=<today> to Pac-Man image URLs (forces browsers to re-fetch) ----
# Remove any existing ?v= param, then append today's date. Applied to profile/README.md
# (source of truth); sync step copies it to README.md next.
log "step 0b: cache-busting Pac-Man image URLs (?v=$TODAY)"
sed -i "s|pacman-contribution-graph\(-dark\)\?\.svg?v=[^\"' )]*|pacman-contribution-graph\1.svg|g" profile/README.md
sed -i "s|pacman-contribution-graph\(-dark\)\?\.svg|pacman-contribution-graph\1.svg?v=$TODAY|g" profile/README.md

# ---- 1. Sync profile README → root README (carries the ?v= param) ----
log "step 1/3: syncing profile README"
node "$REPO/scripts/sync-profile-readme.mjs" >> "$LOG" 2>&1 || { log "ERROR: sync-profile-readme.mjs failed"; exit 1; }

# ---- 2. Regenerate Pac-Man contribution graph (light + dark) ----
log "step 2/3: regenerating Pac-Man contribution graph"
WT="$(mktemp -d)/pacman-wt"
trap 'rm -rf "$WT"' EXIT
git worktree add --detach --force "$WT" output >/dev/null 2>&1 \
  || git worktree add --detach "$WT" output >/dev/null
cd "$WT"
"$REPO/scripts/pacman-graph/node_modules/.bin/pacman-contribution-graph" \
  --game pacman --platform github --username Hardik-Sankhla \
  --gameTheme github --output pacman-contribution-graph.svg >/dev/null
"$REPO/scripts/pacman-graph/node_modules/.bin/pacman-contribution-graph" \
  --game pacman --platform github --username Hardik-Sankhla \
  --gameTheme github-dark --output pacman-contribution-graph-dark.svg >/dev/null
cd "$REPO"

# ---- 3. Commit + push main (README changes + ?v= param only when they differ) ----
log "step 3/3: committing main"
git -C "$REPO" add -A
if ! git -C "$REPO" diff --cached --quiet; then
  git -C "$REPO" -c user.name="Hardik Sankhla" -c user.email="Hardik-Sankhla@users.noreply.github.com" \
    commit -m "chore: automated daily sync $TODAY [skip ci]" >/dev/null
  git -C "$REPO" push origin main >/dev/null
  log "main updated and pushed ($TODAY)"
else
  log "main: no README changes to commit"
fi

# ---- 4. Push Pac-Man graph to output branch (feeds the README image) ----
cd "$WT"
git add pacman-contribution-graph.svg pacman-contribution-graph-dark.svg
if ! git diff --cached --quiet; then
  git -c user.name="Hardik Sankhla" -c user.email="Hardik-Sankhla@users.noreply.github.com" \
    commit -m "chore: update Pac-Man contribution graph $TODAY [skip ci]" >/dev/null
  git push origin HEAD:refs/heads/output >/dev/null
  log "Pac-Man graph pushed to output ($TODAY)"
else
  log "Pac-Man graph: unchanged"
fi

log "maintenance complete ($TODAY)"
