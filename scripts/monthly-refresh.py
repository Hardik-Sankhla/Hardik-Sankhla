#!/usr/bin/env python3
"""
Monthly Creative Refresh Task for "Currently Building" Section.
Inspects recent public repository activity on GitHub (with local fallback) and
proposes candidate updates in .maintenance/reports/monthly-refresh-YYYY-MM.md.
Advisory only: never modifies profile/README.md without approval.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
PROFILE_README = REPO_ROOT / "profile" / "README.md"
REPORTS_DIR = REPO_ROOT / ".maintenance" / "reports"
REPORTS_DIR.mkdir(parents=True, exist_ok=True)

IST = timezone(timedelta(hours=5, minutes=30))
GITHUB_USER = "Hardik-Sankhla"
EXCLUDED_REPOS = {
    "Hardik-Sankhla",
    "HardikSankhla",
    "test-actions-compare",
    "undercover",
    "TEST",
    "TESTMAIN",
}


def fetch_recent_repos(limit: int = 25) -> tuple[list[dict], str]:
    """Fetch recently pushed public repositories via GitHub REST API."""
    url = f"https://api.github.com/users/{GITHUB_USER}/repos?sort=pushed&per_page={limit}"
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Hardik-Sankhla-Monthly-Refresh/1.0",
            "Accept": "application/vnd.github+json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            if isinstance(data, list):
                return data, "github-api"
    except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, json.JSONDecodeError) as exc:
        return [], f"offline ({exc})"
    return [], "unavailable"


def parse_current_building() -> list[str]:
    """Extract current project titles listed under Currently Building."""
    if not PROFILE_README.exists():
        return []
    text = PROFILE_README.read_text(encoding="utf-8")
    match = re.search(r"##\s+.*?Currently Building(.*?)(?:\n---|\n##\s|$)", text, re.S)
    if not match:
        return []
    section = match.group(1)
    return re.findall(r"\|\s*\*\*([^*|]+)\*\*\s*\|", section)


def local_commit_summary() -> list[str]:
    """Read recent local commit messages for context."""
    res = subprocess.run(
        ["git", "log", "-n", "10", "--pretty=format:%h %cs %s"],
        capture_output=True,
        text=True,
        cwd=REPO_ROOT,
    )
    if res.returncode == 0 and res.stdout.strip():
        return res.stdout.strip().splitlines()
    return []


def score_candidate(repo: dict) -> tuple[int, list[str]]:
    """Score repository relevance for AI Systems / Agentic / Infra showcase."""
    name = repo.get("name", "")
    desc = (repo.get("description") or "").lower()
    lang = (repo.get("language") or "").lower()
    score = 0
    reasons: list[str] = []

    if name in EXCLUDED_REPOS:
        return -100, ["excluded meta/test repo"]
    if repo.get("archived"):
        return -50, ["archived"]
    if not repo.get("description"):
        score -= 10
    else:
        score += 15
        reasons.append("has description")

    keywords = {
        "agent": 20,
        "llm": 20,
        "ai": 12,
        "harness": 18,
        "observability": 18,
        "eval": 18,
        "rust": 10,
        "mcp": 15,
        "rag": 18,
        "inference": 16,
    }
    haystack = f"{name.lower()} {desc}"
    for kw, pts in keywords.items():
        if kw in haystack:
            score += pts
            reasons.append(kw)

    if lang in {"python", "rust", "typescript", "go"}:
        score += 8
        reasons.append(f"lang:{lang}")

    if not repo.get("fork"):
        score += 10
        reasons.append("original")

    return score, reasons


def main() -> int:
    now = datetime.now(IST)
    month_str = now.strftime("%Y-%m")
    report_path = REPORTS_DIR / f"monthly-refresh-{month_str}.md"

    current_items = parse_current_building()
    repos, source = fetch_recent_repos()
    commits = local_commit_summary()

    candidates = []
    for repo in repos:
        score, reasons = score_candidate(repo)
        if score > 0:
            candidates.append((score, repo, reasons))
    candidates.sort(key=lambda item: (item[0], item[1].get("pushed_at", "")), reverse=True)
    top_candidates = candidates[:5]

    lines = [
        f"# MONTHLY CREATIVE REFRESH — {month_str}",
        "",
        f"**Generated:** {now.strftime('%Y-%m-%d %H:%M:%S IST')}  ",
        f"**Activity Source:** `{source}`  ",
        "**Action Mode:** Advisory (requires approval before updating `profile/README.md`)",
        "",
        "## Current \"Currently Building\" Entries",
    ]
    if current_items:
        for item in current_items:
            lines.append(f"- **{item}**")
    else:
        lines.append("- *(None detected)*")

    lines.extend(["", "## Top Suggested Refresh Candidates (From Recent Repo Activity)"])
    if top_candidates:
        lines.append("")
        lines.append("| Repository | Last Push | Language | Summary | Signals |")
        lines.append("| :--- | :--- | :--- | :--- | :--- |")
        for score, repo, reasons in top_candidates:
            name = repo.get("name", "")
            url = repo.get("html_url", f"https://github.com/{GITHUB_USER}/{name}")
            pushed = (repo.get("pushed_at") or "")[:10]
            lang = repo.get("language") or "—"
            desc = (repo.get("description") or "No description").replace("|", "\\|")
            sig = ", ".join(reasons[:4])
            lines.append(f"| [{name}]({url}) | `{pushed}` | `{lang}` | {desc} | `{sig}` (`{score}`) |")
    else:
        lines.append("")
        lines.append(f"Live GitHub API probe unavailable (`{source}`). Re-run with network access to pull fresh repository activity.")

    lines.extend(["", "## Recent Local Platform Commits"])
    for c in commits[:6]:
        lines.append(f"- `{c}`")

    lines.extend([
        "",
        "## Suggested Next Steps",
        "1. Review whether any active public repositories above should replace or link inside **Currently Building**.",
        "2. If updating `profile/README.md`, keep claims verifiable and run `node scripts/sync-profile-readme.mjs` + validations.",
        "3. Re-baseline SVGs only if visual assets were intentionally changed (`python3 scripts/daily-maintenance.py --update-baselines`).",
        "",
    ])

    report_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"✨ Monthly creative refresh report saved to: {report_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
