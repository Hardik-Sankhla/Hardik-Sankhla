---
name: github-profile-maintenance
description: Daily GitHub profile health checks, visual regression, link rot detection, and monthly creative refresh via Hermes
category: productivity
---

# GitHub Profile Maintenance Skill

Automated maintenance for the GitHub profile repository (`Hardik-Sankhla/Hardik-Sankhla`).

## Schedules
- **Daily Health Check:** Daily at 09:00 Asia/Kolkata (IST) via `scripts/daily-maintenance.py`
- **Monthly Creative Refresh:** 1st of each month at 09:30 Asia/Kolkata (IST) via `scripts/monthly-refresh.py`
- **Reports:** `.maintenance/reports/health-YYYY-MM-DD.md` and `.maintenance/reports/monthly-refresh-YYYY-MM.md`

## Checks Performed
1. **Repository Health** — Git status, branch sync, uncommitted changes
2. **README Health** — Validation (`validate-readme.py`), `profile/README.md` <-> `README.md` sync, Pac-Man removal
3. **Project Monitoring** — Featured repository and canonical case-study URL extraction
4. **Asset Health** — Active SVG XML validation (`validate-svgs.py`), `<500 KB` check, theme readiness, `prefers-reduced-motion`, static fallbacks, zero `<foreignObject>`/`<script>`
5. **Visual Regression** — Compares active SVGs against approved `.maintenance/baselines/svg-baselines.json` hashes and `viewBox` dimensions
6. **Link Rot Detector** — Probes all project URLs, `shields.io` badge endpoints, portfolio URL, and raw SVG targets
7. **Actions Health** — Workflow file presence and disabled workflow audit
8. **Content Accuracy** — Education claim verification, placeholders, monthly refresh freshness

## Issue Classification
- **P0:** Security or critical repository failure -> `CRITICAL` status
- **P1:** Broken visuals, missing baseline asset, 404 link, incorrect info -> `WARNING` status
- **P2:** Visual baseline drift, untracked SVG, non-critical automation issues
- **P3:** Cosmetic improvements or offline probe notices

## Commands
- Run daily check: `python3 scripts/daily-maintenance.py`
- Update approved SVG baselines: `python3 scripts/daily-maintenance.py --update-baselines`
- Run monthly creative refresh suggestions: `python3 scripts/monthly-refresh.py`

## Configuration
- Daily timer: `.hermes/cron/github-profile-maintenance.timer`
- Monthly timer: `.hermes/cron/github-profile-monthly-refresh.timer`
