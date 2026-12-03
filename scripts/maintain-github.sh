#!/usr/bin/env bash
#
# maintain-github.sh
#
# 100% FREE, fully autonomous maintenance for Hardik-Sankhla/Hardik-Sankhla.
# Replaces every billing-dependent GitHub Actions workflow with local cron:
#
#   1. sync-content.mjs        → apps/web/generated/projects.json + apps/docs/docs/*.md
#   2. sync-profile-readme.mjs → profile/README.md → README.md
#   3. Pac-Man graph           → output/pacman-contribution-graph{,-dark}.svg  (output branch)
#   4. Next.js static export   → apps/web/out/                                  (gh-pages branch → GitHub Pages, FREE)
#   5. Commit + push main      → keeps repo README/content current
#   6. Commit + push gh-pages  → live portfolio at https://hardik-sankhla.github.io/Hardik-Sankhla/
#   7. Commit + push output    → fresh Pac-Man graph on the profile README
#
# Zero GitHub Actions, zero Vercel, zero credit card. Runs daily via cron.
#
set -euo pipefail

REPO="/home/hardik-sankhla/profile-repo"
WEB="$REPO/apps/web"
LOG_DIR="$REPO/scripts/maintain-github"
LOG="$LOG_DIR/cron.log"
TODAY="$(date +%F)"

mkdir -p "$LOG_DIR"

log() { printf '[%s] %s\n' "$(date '+%F %T')" "$*" | tee -a "$LOG"; }

cd "$REPO"

# ---- 0. Sync main + fetch refs (fast-forward only; non-fatal on hiccups) ----
git pull --ff-only origin main >/dev/null 2>&1 || log "warn: main pull skipped"
git fetch origin output:output >/dev/null 2>&1 || log "warn: output fetch skipped"
git fetch origin gh-pages:gh-pages >/dev/null 2>&1 || log "warn: gh-pages fetch skipped"

# ---- 1. Sync canonical content → generated JSON + docs indexes ----
log "step 1/6: syncing content (projects, guides, courses)"
node "$REPO/scripts/sync-content.mjs" >> "$LOG" 2>&1 || { log "ERROR: sync-content.mjs failed"; exit 1; }

# ---- 2. Sync profile README → root README ----
log "step 2/6: syncing profile README"
node "$REPO/scripts/sync-profile-readme.mjs" >> "$LOG" 2>&1 || { log "ERROR: sync-profile-readme.mjs failed"; exit 1; }

# ---- 3. Regenerate Pac-Man contribution graph (light + dark) ----
log "step 3/6: regenerating Pac-Man contribution graph"
WT="$(mktemp -d)/pacman-wt"
trap 'rm -rf "$WT" "$PAGE_WT" 2>/dev/null' EXIT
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

# ---- 4. Build Next.js static export for GitHub Pages ----
log "step 4/6: building Next.js static export"
if [ ! -d "$WEB/node_modules" ]; then
  log "installing web dependencies (first run)"
  (cd "$WEB" && npm install --no-audit --no-fund >/dev/null 2>&1) || { log "ERROR: npm install failed"; exit 1; }
fi
(cd "$WEB" && GITHUB_PAGES=true npm run build >/dev/null 2>&1) || { log "ERROR: next build failed"; exit 1; }

# ---- 5. Commit + push main (content, README, lockfile changes) ----
log "step 5/6: committing main"
git -C "$REPO" add -A
if ! git -C "$REPO" diff --cached --quiet; then
  git -C "$REPO" -c user.name="Hardik Sankhla" -c user.email="Hardik-Sankhla@users.noreply.github.com" \
    commit -m "chore: automated daily sync $TODAY [skip ci]" >/dev/null
  git -C "$REPO" push origin main >/dev/null
  log "main updated and pushed ($TODAY)"
else
  log "main: no content changes to commit"
fi

# ---- 6. Push static export to gh-pages (GitHub Pages, FREE) ----
log "step 6/6: publishing static site to gh-pages"
PAGE_WT="$(mktemp -d)/pages-wt"
trap 'rm -rf "$WT" "$PAGE_WT"' EXIT
if git -C "$REPO" rev-parse --verify --quiet gh-pages >/dev/null 2>&1; then
  git -C "$REPO" worktree add --detach --force "$PAGE_WT" gh-pages >/dev/null 2>&1 \
    || git -C "$REPO" worktree add --detach "$PAGE_WT" gh-pages >/dev/null
else
  git -C "$REPO" worktree add --detach "$PAGE_WT" origin/gh-pages >/dev/null 2>&1 \
    || { log "creating new gh-pages branch"; git -C "$REPO" checkout --orphan gh-pages >/dev/null 2>&1 || true; git -C "$REPO" worktree add --detach "$PAGE_WT" gh-pages >/dev/null 2>&1 || true; }
fi
cd "$PAGE_WT"
# Clear old, copy fresh export (keep .git)
find . -path ./.git -prune -o -exec rm -rf {} + 2>/dev/null || true
cp -r "$WEB/out/." ./
# GitHub Pages: bypass Jekyll
touch .nojekyll
git add -A
if ! git diff --cached --quiet; then
  git -c user.name="Hardik Sankhla" -c user.email="Hardik-Sankhla@users.noreply.github.com" \
    commit -m "chore: deploy static site $TODAY [skip ci]" >/dev/null
  git push origin HEAD:gh-pages >/dev/null
  log "gh-pages deployed ($TODAY) → https://hardik-sankhla.github.io/Hardik-Sankhla/"
else
  log "gh-pages: no site changes to deploy"
fi

# ---- push Pac-Man graph to output branch ----
cd "$WT"
git add pacman-contribution-graph.svg pacman-contribution-graph-dark.svg
if ! git diff --cached --quiet; then
  git -c user.name="Hardik Sankhla" -c user.email="Hardik-Sankhla@users.noreply.github.com" \
    commit -m "chore: update Pac-Man contribution graph $TODAY [skip ci]" >/dev/null
  git push origin HEAD:output >/dev/null
  log "Pac-Man graph pushed to output ($TODAY)"
else
  log "Pac-Man graph: unchanged"
fi

log "maintenance complete ($TODAY)"
