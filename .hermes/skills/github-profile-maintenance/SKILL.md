---
name: github-profile-maintenance
description: Daily GitHub profile health checks and maintenance via Hermes
category: productivity
---

# GitHub Profile Maintenance Skill

Daily automated maintenance for the GitHub profile repository (Hardik-Sankhla/Hardik-Sankhla).

## Schedule
- **Frequency:** Daily at 09:00 Asia/Kolkata (IST)
- **Script:** `scripts/daily-maintenance.py`
- **Reports:** `.maintenance/reports/health-YYYY-MM-DD.md`

## Checks Performed
1. **Repository Health** - Git status, branch sync, uncommitted changes
2. **README Health** - Validation, sync between profile/README.md and README.md, Pac-Man detection
3. **Project Monitoring** - Featured repository link extraction
4. **Asset Health** - SVG validation, file existence, size checks
5. **Actions Health** - Workflow file existence, disabled workflow detection
6. **Content Accuracy** - Education claims, placeholder content, date freshness

## Issue Classification
- **P0:** Security or critical repository failure → CRITICAL status
- **P1:** Broken visuals, incorrect info, critical broken links → WARNING status
- **P2:** Outdated content, non-critical automation issues
- **P3:** Cosmetic improvements, optional enhancements

## Actions
- **Automatic:** Report generation, issue detection
- **Manual (require approval):** Content updates, workflow fixes, branch merges

## Integration
- Runs via Hermes cron timer
- Reports stored in `.maintenance/reports/`
- Can be triggered manually: `python scripts/daily-maintenance.py`

## Configuration
Timer file: `.hermes/cron/github-profile-maintenance.timer`
- Uses project's Python venv
- Runs from repo root
- Persistent across reboots