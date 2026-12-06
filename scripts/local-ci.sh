#!/usr/bin/env bash
# Zero-cost local CI for GitHub profile validation
# Runs on Dell Latitude 7390 (Ubuntu) — no GitHub-hosted runners required
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log() { echo -e "${BLUE}[CI]${NC} $*"; }
pass() { echo -e "${GREEN}[PASS]${NC} $*"; }
fail() { echo -e "${RED}[FAIL]${NC} $*"; }
warn() { echo -e "${YELLOW}[WARN]${NC} $*"; }

EXIT_CODE=0

run_check() {
    local name="$1"
    shift
    log "Running: $name"
    if "$@"; then
        pass "$name"
        return 0
    else
        fail "$name"
        EXIT_CODE=1
        return 1
    fi
}

# Phase 1: Environment
log "=== Environment Audit ==="
run_check "Ubuntu version" bash -c "lsb_release -d"
run_check "Python version" bash -c "python3 --version"
run_check "Git version" bash -c "git --version"
run_check "Repository path" bash -c "pwd"
run_check "Current branch" bash -c "git branch --show-current"
run_check "Current commit" bash -c "git rev-parse --short HEAD"

# Phase 2: Validation scripts
log "=== Validation Suite ==="

# Python virtual environment (reuse if exists)
VENV_DIR="$REPO_ROOT/.venv-ci"
if [[ ! -d "$VENV_DIR" ]]; then
    log "Creating virtual environment at $VENV_DIR"
    python3 -m venv "$VENV_DIR"
fi

# Activate and install minimal deps
# shellcheck source=/dev/null
source "$VENV_DIR/bin/activate"
pip install --quiet --upgrade pip
pip install --quiet aiohttp

run_check "README validation" python3 scripts/validate-readme.py
run_check "SVG validation" python3 scripts/validate-svgs.py
run_check "Link validation" python3 scripts/validate-links.py

# Phase 3: Content & sync checks
log "=== Content & Sync Checks ==="
run_check "README sync (profile → root)" bash -c "diff README.md profile/README.md"
run_check "Git diff --check" bash -c "git diff --check main..feat/profile-redesign 2>/dev/null || git diff --check"

# Phase 4: SVG asset checks (exclude backup-* directories)
log "=== SVG Asset Checks ==="
SVG_COUNT=$(find assets/profile -path 'assets/profile/backup-*' -prune -o -name '*.svg' -type f -print | wc -l)
run_check "SVG count ($SVG_COUNT active files)" bash -c "test $SVG_COUNT -ge 37"

# Phase 5: Build verification (local only)
log "=== Local Build Verification ==="
run_check "Content sync" bash -c "node scripts/sync-content.mjs"
run_check "MkDocs build" bash -c "mkdocs build -f config/mkdocs.yml --strict"
run_check "Next.js build" bash -c "cd apps/web && npm run build"

# Phase 6: Security checks
log "=== Security Checks ==="
run_check "No secrets in tracked files" bash -c "git log --all --full-history --oneline -- '*secret*' '*token*' '*password*' '*key*' 2>/dev/null | grep -v '.disabled' | grep -v 'test' | grep -v 'example' | head -1 | cat >/dev/null; test \${PIPESTATUS[0]} -ne 0 || test -z \"\$(git log --all --full-history --oneline -- '*secret*' '*token*' '*password*' '*key*' 2>/dev/null | grep -v '.disabled' | grep -v 'test' | grep -v 'example' | head -1)\""
run_check "No hardcoded local paths" bash -c "! grep -r '/home/hardik-sankhla' --include='*.md' --include='*.yml' --include='*.yaml' --include='*.py' --include='*.sh' . 2>/dev/null | grep -v '.venv' | grep -v '.git' | grep -v 'DEPLOYMENT_REVIEW' | grep -v '.github' | grep -v 'ACTIONS_EXECUTION_REPORT' | grep -v 'phase-0-forensic-audit' | grep -v 'local-ci.sh' | grep -q ."

# Summary
echo
log "=== CI Summary ==="
if [[ $EXIT_CODE -eq 0 ]]; then
    pass "All checks passed ✓"
else
    fail "Some checks failed ✗"
fi
exit $EXIT_CODE
