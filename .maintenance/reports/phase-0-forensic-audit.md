# Phase 0 — Forensic Repository Audit
**Repository:** Hardik-Sankhla/Hardik-Sankhla  
**Audit Date:** 2026-12-06  
**Auditor:** Hermes Agent  
**Scope:** Complete read-only investigation of local and remote state  

---

## Executive Summary

The repository is a **multi-surface engineering portfolio** with three public faces:
1. **GitHub Profile README** (root `README.md` ↔ `profile/README.md`)
2. **Portfolio Website** (Next.js 16 on Vercel at `hardik-sankhla.vercel.app`)
3. **Documentation Site** (MkDocs Material on GitHub Pages at `hardik-sankhla.github.io`)

**Critical Finding:** The Pac-Man contribution graph workflow has been **failing daily for 30+ days** (since 2026-11-03) and is in `deleted` state on GitHub, yet scheduled runs still trigger and fail. All workflow files on `main` are `.disabled` — no active CI/CD runs on the repository except the built-in GitHub Pages deployment.

---

## 1. Repository Structure (Local vs Remote)

### Local Clone: `/home/hardik-sankhla/github-profile-audit`
```
Hardik-Sankhla/
├── README.md                      ← Mirror of profile/README.md (138 lines)
├── profile/
│   └── README.md                  ← **Authoritative profile source** (138 lines, identical to root)
├── apps/
│   ├── web/                       ← Next.js 16 portfolio (Vercel)
│   │   ├── app/, components/, lib/, generated/, public/
│   │   └── package.json (Next.js 16.2.3, React 18.3.1)
│   └── docs/                      ← MkDocs Material site
│       ├── docs/ (generated), requirements.txt
├── content/                       ← **Canonical content source**
│   ├── projects/ (5 files)        ← Detailed project case studies
│   ├── guides/ (4 files)
│   ├── courses/ (2 files)
│   ├── blogs/ (placeholder)
│   └── about.md
├── config/
│   ├── mkdocs.yml                 ← MkDocs config (site: hardik-sankhla.github.io)
│   └── site-config.ts
├── scripts/
│   ├── sync-content.mjs           ← /content → apps/web/generated + apps/docs/docs
│   ├── sync-profile-readme.mjs    ← profile/README.md → README.md
│   ├── generate-pacman-graph.sh   ← Local Pac-Man SVG generator (cron)
│   ├── maintain-github.sh         ← Daily maintenance orchestrator (cron)
│   └── pacman-graph/              ← Local npm package (pinned)
├── system/                        ← Governance & agent instructions
│   ├── AGENT_PROTOCOL.md, AGENTS.md, AI_RULES.md, OPERATIONS.md
│   ├── REPOSITORY_GUIDE.md, copilot-instructions.md
│   ├── instructions/, prompts/, blocks/
├── archive/                       ← Legacy preservation (Jekyll, old assets)
├── .github/
│   └── workflows/
│       ├── deploy-github-pages.yml.disabled
│       ├── main.yml.disabled       ← Pac-Man generator (deleted on remote)
│       ├── minimal-test.yml.disabled
│       ├── test-action.yml.disabled
│       └── vercel-deploy.yml.disabled
├── output/
│   ├── pacman-contribution-graph.svg
│   └── pacman-contribution-graph-dark.svg
└── .maintenance/reports/          ← Existing audit reports (4 files)
```

### Remote State (GitHub API)
| Branch | HEAD Commit | Description |
|--------|-------------|-------------|
| `main` | `75fe548` (2026-12-06) | Automated daily sync commit |
| `output` | `8479127` (2026-12-06) | Pac-Man SVGs only (2 files) |

**Divergence:** Local clone matches remote `main` at `75fe548`. No uncommitted local changes.

---

## 2. Current Profile README Analysis

### Content (Identical in `README.md` and `profile/README.md`)
```markdown
# Hardik Sankhla
**AI Engineer** • LLM Systems, Agentic AI & Backend Infrastructure • Jodhpur, India

[4 badges: LinkedIn, GitHub, Email, PeerList]

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".../output/pacman-contribution-graph-dark.svg?v=2026-12-06">
  <source media="(prefers-color-scheme: light)" srcset=".../output/pacman-contribution-graph.svg?v=2026-12-06">
  <img alt="Pac-Man contribution graph" src=".../output/pacman-contribution-graph.svg?v=2026-12-06">
</picture>

## About Me
AI Engineer building LLM-powered software systems...
Focus areas: LLM apps, Agentic systems, Backend, AI infrastructure

## Education
**B.Tech CSE (Data Science)** — JIET, Jodhpur  
**2021 – 2025** • **Degree awarded** ⚠️ **UNVERIFIED**

## Experience
### AI Engineer — Gyan Netra (Sep 2025 – Feb 2026) — Paid internship
### AI Intern — Gyan Netra (Nov 2024 – Aug 2025) — Phase 1 unpaid, Phase 2 paid
### School of AI — Training/Coursework (Apr – Sep 2025) — Unpaid
### AWS Cloud Computing Intern — LinuxWorld (Jul – Sep 2023) — Paid Training
### Frontend Developer Intern — SEED Infotech (May – Jun 2023) — Paid Training

## Technical Skills
### Languages & Core: Python, FastAPI, SQL, JavaScript, HTML/CSS, Git, Linux, Docker
### AI/ML/Data: PyTorch, TensorFlow, scikit-learn, Pandas, NumPy, LangChain, Ollama, ChromaDB, Streamlit, OpenTelemetry
### Cloud/Infra: AWS (EC2, S3, EBS, EFS, Lambda, Rekognition, Comprehend), PostgreSQL, Redis, RabbitMQ, Celery, Nginx
### Exposure: Kubernetes, Kafka, Grafana, Loki, Prometheus, MLflow, DVC, Airflow, Prefect

## Featured Personal Projects (10 projects, all with repo links)
1. relay-connect ✅ 200
2. OpportunityOS ✅ 200
3. AiOS ✅ 200
4. SCHOOL-OF-AI ✅ 200
5. CNN-Plastic-Waste-Classification ✅ 200
6. Mastering-Agentic-Design-Patterns ✅ 200
7. PREDICT-EMPLOYEE-RETENTION ✅ 200
8. HOUSE-PRICE-PREDICTION ✅ 200
9. Message-Using-Python ✅ 200
10. emlpy ❌ 404, Prolog ❌ 404, Invoice-Extraction ❌ 404, agent_observatory ❌ 404

## Portfolio Projects (Canonical Content — 5 projects from /content/projects/)
- AI-Powered Chatbot, Computer Vision System, LLM Evaluation & Observability Pipeline
- ML Recommendation API Platform, Predictive Maintenance MLOps System

## Connect
Email, LinkedIn, GitHub, PeerList, Location (Jodhpur, IST)
```

### Visual Problems Identified
| Issue | Severity | Evidence |
|-------|----------|----------|
| **Pac-Man contribution graph** | Critical | Referenced in `<picture>` element; external dependency on `output` branch; workflow failing daily |
| **"Degree awarded" claim** | High | User records indicate graduation pending verification (4th semester result awaited) |
| **4/13 featured project repos return 404** | High | `emlpy`, `Prolog`, `Invoice-Extraction`, `agent_observatory` not found |
| **Duplicate content** | Medium | `README.md` and `profile/README.md` are byte-for-byte identical |
| **No custom visual identity** | Medium | Generic centered heading + badges + Pac-Man; no distinctive engineering aesthetic |
| **Large project table** | Medium | 13-row markdown table breaks mobile rendering |
| **No animated/terminal hero** | Low | Static markdown only; misses "engineering dashboard" aesthetic |

---

## 3. Pac-Man Implementation — Complete Forensic Trace

### Local Files
| File | Purpose | Status |
|------|---------|--------|
| `scripts/generate-pacman-graph.sh` | Standalone SVG generator (worktree → output branch) | Functional, runs via cron |
| `scripts/maintain-github.sh` | Daily orchestrator (sync + Pac-Man + commit/push) | Functional, runs via cron |
| `scripts/pacman-graph/package.json` | Pinned `pacman-contribution-graph@5.3.1` | Local, no network dependency |
| `output/pacman-contribution-graph.svg` | Light theme SVG (45 KB) | Current as of 2026-12-06 |
| `output/pacman-contribution-graph-dark.svg` | Dark theme SVG (45 KB) | Current as of 2026-12-06 |

### Remote Workflow (Deleted but Still Running)
| Property | Value |
|----------|-------|
| Workflow ID | `307262990` |
| Name | `Generate Pac-Man Game` |
| Path | `.github/workflows/main.yml` |
| State | `deleted` (since 2026-12-04) |
| Schedule | Daily at midnight UTC (`0 */24 * * *`) |
| Triggers | `push: main`, `workflow_dispatch`, `schedule` |
| Permissions | `contents: write` |
| Third-party Actions | `abozanona/pacman-contribution-graph@main` (unpinned), `crazy-max/ghaction-github-pages@v2.1.3` |

### Failure History (Last 30 Runs)
```
All 30 runs: CONCLUSION=failure, STATUS=completed
Duration: ~3 seconds each (instant failure)
Latest: 2026-12-02T19:36:01Z
Earliest observed: 2026-11-03T04:52:26Z
```

**Root Cause Hypothesis:** The workflow was deleted on 2026-12-04 but GitHub's scheduler continues to trigger runs for deleted scheduled workflows for a grace period, or the workflow file was restored temporarily. The instant failure (3s) with no step output suggests a **configuration/permission error at workflow initialization** — likely `GITHUB_TOKEN` lacking `contents: write` on the repository, or the `output` branch protection, or the third-party action failing to resolve.

### Why This Matters
1. **CI Noise:** 30+ failed runs pollute Actions tab
2. **Permission Risk:** Workflow requests `contents: write` unnecessarily
3. **Branch Pollution:** Writes to `output` branch (may conflict with GitHub Pages `gh-pages`)
4. **Unpinned Dependency:** `@main` tag on third-party action = supply chain risk
5. **Visual Dependency:** Profile README depends on `output` branch SVGs — if Actions fails, profile shows broken images

---

## 4. GitHub Actions & Billing Investigation

### Account/Repository Settings
```json
{
  "enabled": true,
  "allowed_actions": "all",
  "sha_pinning_required": false
}
```
- Actions **enabled** at repository level
- All actions **allowed** (no restriction to verified/local only)
- No SHA pinning required

### Billing Status
- Repository is **public**
- GitHub Docs: *"Standard GitHub-hosted runners for public repositories are free"*
- No billing restriction evidence found
- **Conclusion:** Billing is **NOT** the root cause of Pac-Man failures

### Active Workflows on Remote
| Workflow | State | Path |
|----------|-------|------|
| `pages-build-deployment` | `active` | `dynamic/pages/pages-build-deployment` (built-in GitHub Pages) |
| `Generate Pac-Man Game` | `deleted` | `.github/workflows/main.yml` |

### Disabled Workflow Files on `main`
All 5 workflow files have `.disabled` extension — **GitHub ignores them completely**:
- `deploy-github-pages.yml.disabled` — GitHub Pages deployment (MkDocs)
- `main.yml.disabled` — Pac-Man generator (deleted on remote)
- `minimal-test.yml.disabled` — Trivial test
- `test-action.yml.disabled` — Trivial test
- `vercel-deploy.yml.disabled` — Vercel preview/production deploy

**Critical Gap:** No active CI/CD for Vercel deployment, MkDocs deployment, or validation.

---

## 5. Content Verification Against Source of Truth

### Education Claim Verification
| Profile Claims | User Records (Memory) | Discrepancy |
|----------------|----------------------|-------------|
| "Degree awarded" (2025) | "Graduation and final marksheet pending verification" | **Critical** — Unverified graduation claim |
| "2021–2025" | Enrollment: 21E1JDDSM40P010, Roll: 21EJDDS137 | Dates plausible but degree status wrong |

### Employment Timeline Verification
| Profile | User Records | Status |
|---------|-------------|--------|
| Gyan Netra AI Engineer: Sep 2025 – Feb 2026 (Paid) | ✅ Matches: "Sep 2025 – Feb 2026 paid internship" | Verified |
| Gyan Netra AI Intern: Nov 2024 – Aug 2025 (Phased) | ✅ Matches: Phase 1 unpaid (Nov–Apr), Phase 2 paid (May–Aug) | Verified |
| School of AI: Apr – Sep 2025 (Unpaid) | ✅ Matches: "Training / Coursework" | Verified |
| LinuxWorld: Jul – Sep 2023 (Paid Training) | ✅ Matches | Verified |
| SEED Infotech: May – Jun 2023 (Paid Training) | ✅ Matches | Verified |

### Project Repository Verification
| Project in Profile | Repo Exists | Status |
|-------------------|-------------|--------|
| relay-connect | ✅ | Public |
| OpportunityOS | ✅ | Public |
| AiOS | ✅ | Public |
| SCHOOL-OF-AI | ✅ | Public |
| CNN-Plastic-Waste-Classification | ✅ | Public |
| Mastering-Agentic-Design-Patterns | ✅ | Public |
| PREDICT-EMPLOYEE-RETENTION | ✅ | Public |
| HOUSE-PRICE-PREDICTION | ✅ | Public |
| Message-Using-Python | ✅ | Public |
| emlpy | ❌ 404 | **Remove or verify** |
| Prolog | ❌ 404 | **Remove or verify** |
| Invoice-Extraction | ❌ 404 | **Remove or verify** |
| agent_observatory | ❌ 404 | **Remove or verify** |

### Canonical Content Projects (from `/content/projects/`)
All 5 projects are **detailed case studies** with frontmatter but **not linked in profile README**:
1. AI-Powered Chatbot (LangChain, OpenAI, FastAPI)
2. Computer Vision System (YOLOv8, OpenCV, TensorFlow)
3. LLM Evaluation & Observability Pipeline (FastAPI, OpenTelemetry, PostgreSQL)
4. ML Recommendation API Platform (Scikit-learn, FastAPI, Redis)
5. Predictive Maintenance MLOps System (XGBoost, Airflow, Docker)

---

## 6. Existing Automation & Maintenance

### Local Cron Scripts (User's Machine)
| Script | Schedule | Purpose | Dependencies |
|--------|----------|---------|--------------|
| `maintain-github.sh` | Daily (assumed 09:00 IST) | Sync profile, regenerate Pac-Man, commit/push main + output | Local git, Node.js, pacman-graph npm package |
| `generate-pacman-graph.sh` | Called by maintain-github.sh | Generate Pac-Man SVGs, push to output branch | Same as above |

### Hermes Daily Job (Proposed in Mission)
- Schedule: 09:00 Asia/Kolkata
- Scope: Repository health, README health, Project monitoring, Asset monitoring, Actions monitoring, Content maintenance
- **Not yet implemented** — this audit is Phase 0 prerequisite

### Synchronization Architecture
```
profile/README.md → [sync-profile-readme.mjs] → README.md (root)
/content/projects/*.md → [sync-content.mjs] → apps/web/generated/projects.json + apps/docs/docs/*.md
```
- Both sync scripts are **deterministic, idempotent, validated locally**
- No CI validation currently (all workflows disabled)

---

## 7. Security & Hygiene Findings

| Check | Result |
|-------|--------|
| Tracked secrets | ✅ None |
| `.env.local` in `.gitignore` | ✅ Yes (contains Vercel OIDC token) |
| Large files in history | ✅ None (clean git status) |
| Dependency freshness | ✅ Next.js 16.2.3, React 18.3.1 current |
| Workflow permissions (disabled files) | Minimal where defined |
| `.gitattributes` | ❌ **Missing** — CRLF/LF drift exists (verified in local clone) |

---

## 8. Architecture Assessment

### Strengths
1. **Clean separation of concerns** — `/content` is canonical source, apps consume via sync scripts
2. **Governance layer** (`/system`) — Comprehensive agent instructions, protocols, prompts
3. **Deterministic sync** — Both `sync-content.mjs` and `sync-profile-readme.mjs` are reproducible
4. **Local-first automation** — Cron scripts work without GitHub Actions
5. **Portfolio + Docs deployment targets** — Vercel + GitHub Pages configured

### Technical Debt
1. **Pac-Man dependency chain** — README → `output` branch → failed Actions OR local cron
2. **No active CI/CD** — All workflows disabled; no validation on push
3. **Unverified degree claim** — Professional credibility risk
4. **404 project links** — 4/13 featured projects broken
5. **No link validation** — Automated or manual
6. **Mobile-unfriendly tables** — Large markdown tables in profile
7. **Duplicate README files** — `profile/README.md` and root `README.md` identical
8. **Missing `.gitattributes`** — Line ending drift

---

## 9. Recommended Architecture (Post-Transformation)

```
┌─────────────────────────────────────────────────────────────┐
│                    HERMES SCHEDULER                          │
│                      (09:00 IST daily)                       │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              PROFILE INTELLIGENCE ENGINE                     │
│  ├── Repository monitoring (commits, branches, visibility)  │
│  ├── README validation (links, images, SVGs, Pac-Man refs)  │
│  ├── Project verification (existence, visibility, accuracy) │
│  ├── Career info verification (against user records)        │
│  ├── Asset health (SVG validity, external widget reachability)│
│  └── External dependency checks                             │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    DECISION ENGINE                           │
│  ├── No changes required → HEALTHY report                   │
│  ├── Safe correction → Auto-fix (broken links, regen SVGs)  │
│  ├── Proposed content update → Create PR/branch             │
│  └── Human approval required → Notify, wait                 │
└──────────────────────────┬──────────────────────────────────┘
                           │
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
    ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
    │ LOCAL       │ │ GIT BRANCH  │ │ GITHUB      │
    │ VALIDATION  │ │ / PR        │ │ ACTIONS     │
    │ SCRIPTS     │ │             │ │ (CI ONLY)   │
    │             │ │             │ │             │
    │ • Markdown  │ │ feat/       │ │ • Validate  │
    │ • SVG/XML   │ │ profile-    │ │   PR/PR     │
    │ • Links     │ │ redesign    │ │ • Asset gen │
    │ • Content   │ │             │ │ • Workflow  │
    │ • Security  │ │             │ │   verify    │
    └─────────────┘ └─────────────┘ └─────────────┘
```

---

## 10. Prioritized Implementation Plan

### Phase 0 — Forensic Audit ✅ **COMPLETE**
*This report*

### Phase 1 — Pac-Man Elimination & Cleanup (P0)
| Task | Effort | Risk | Dependency |
|------|--------|------|------------|
| Remove Pac-Man references from `profile/README.md` & `README.md` | 15 min | Low | None |
| Delete `output` branch (after verifying no GitHub Pages conflict) | 10 min | Low | Audit `gh-pages` |
| Remove local Pac-Man scripts (`generate-pacman-graph.sh`, `maintain-github.sh`, `pacman-graph/`) | 10 min | Low | None |
| Delete remote Pac-Man workflow (already `deleted`, confirm) | 5 min | Low | None |

### Phase 2 — Visual Redesign (P1)
| Task | Effort | Risk | Dependency |
|------|--------|------|------------|
| Design 3 visual prototypes (Terminal, Premium Portfolio, Hybrid) | 2 hrs | Low | None |
| Select hybrid design, create design system (palette, typography, spacing) | 1 hr | Low | Phase 2.1 |
| Build new `profile/README.md` with: Hero, Engineering Focus, Featured Projects, Technical Ecosystem, Experience, Activity, Currently Building, Connect | 3 hrs | Medium | Phase 2.2 |
| Generate custom SVG assets (hero, architecture, tech-stack) | 2 hrs | Medium | Phase 2.2 |

### Phase 3 — Content Correction (P1)
| Task | Effort | Risk | Dependency |
|------|--------|------|------------|
| Fix "Degree awarded" → "Degree pending verification" | 5 min | Low | User confirmation |
| Remove 404 project links (emlpy, Prolog, Invoice-Extraction, agent_observatory) | 10 min | Low | None |
| Feature canonical projects from `/content/projects/` in profile | 30 min | Low | Phase 2.3 |
| Verify all external links (PeerList 403, etc.) | 15 min | Low | None |

### Phase 4 — SVG Asset Engine (P2)
| Task | Effort | Risk | Dependency |
|------|--------|------|------------|
| Create `assets/profile/` structure | 10 min | Low | None |
| Build `generate-assets.py` for custom SVGs | 2 hrs | Medium | Phase 2.4 |
| Build `validate-assets.py` (SVG XML, size, GitHub compatibility) | 1 hr | Low | Phase 4.1 |
| Add static fallbacks for all animations | 30 min | Low | Phase 4.1 |

### Phase 5 — Actions Recovery (P2)
| Task | Effort | Risk | Dependency |
|------|--------|------|------------|
| Create minimal test workflow (manual, validates repo structure) | 30 min | Low | None |
| Add `.gitattributes` (LF normalization) | 10 min | Low | None |
| Create validation workflow (markdown, links, SVG, content sync) | 1 hr | Low | Phase 5.2 |
| Restore Vercel deploy workflow (from `.disabled` with fixes) | 45 min | Medium | Phase 5.2 |
| Create MkDocs deploy workflow for GitHub Pages | 45 min | Medium | Phase 5.2 |

### Phase 6 — Hermes Daily Maintenance (P3)
| Task | Effort | Risk | Dependency |
|------|--------|------|------------|
| Implement daily health check script (Python) | 2 hrs | Low | Phase 1-5 |
| Configure Hermes cron (09:00 IST) | 15 min | Low | Phase 6.1 |
| Define P0-P3 classification & approval gates | 30 min | Low | Phase 6.1 |
| Create reporting template (Markdown + PDF) | 45 min | Low | Phase 6.1 |

### Phase 7 — Validation & Preview (P3)
| Task | Effort | Risk | Dependency |
|------|--------|------|------------|
| Test light/dark GitHub themes | 30 min | Low | Phase 2-4 |
| Test desktop/mobile rendering | 30 min | Low | Phase 2-4 |
| Validate all links, images, SVGs | 45 min | Low | Phase 2-4 |
| External widget failure simulation | 30 min | Low | Phase 2-4 |
| Full `git diff` review | 30 min | Low | Phase 2-4 |

### Phase 8 — Deployment Approval (P3)
| Task | Effort | Risk | Dependency |
|------|--------|------|------------|
| Create `feat/profile-redesign` branch | 5 min | Low | Phase 7 |
| Record original commit, create backup | 10 min | Low | Phase 8.1 |
| Prepare approval package (screenshots, diff, rollback plan) | 45 min | Low | Phase 7 |
| Wait for user approval, then merge | 5 min | Low | User decision |

---

## 11. Zero-Cost Constraint Verification

All proposed tools and services are **100% free**:
| Tool/Service | Cost | Usage |
|--------------|------|-------|
| GitHub Actions (public repo) | Free | CI/CD validation, asset generation |
| GitHub Pages | Free | MkDocs documentation site |
| Vercel (personal) | Free | Next.js portfolio hosting |
| GitHub API | Free | Hermes monitoring |
| Python/Node.js local | Free | Asset generation, validation |
| SVG/CSS animations | Free | Custom visual assets |
| No paid APIs, widgets, or services | — | Strictly enforced |

---

## 12. Approval Gates Required Before Phase 1

| Gate | Decision Required |
|------|-------------------|
| **Gate A** | Confirm removal of Pac-Man entirely (no replacement activity graph) |
| **Gate B** | Confirm "Degree awarded" → "Degree pending (4th semester result awaited)" |
| **Gate C** | Approve removal of 4 broken project links (emlpy, Prolog, Invoice-Extraction, agent_observatory) |
| **Gate D** | Select visual direction: Terminal / Premium Portfolio / Hybrid (recommended) |
| **Gate E** | Confirm featured projects: use 3-5 canonical projects from `/content/projects/` + 2-3 best public repos |

---

## 13. Evidence Appendix

### A. Pac-Man Workflow Runs (Last 5)
```json
[
  {"created_at":"2026-12-02T19:36:01Z","conclusion":"failure","duration_s":3},
  {"created_at":"2026-12-01T13:34:08Z","conclusion":"failure","duration_s":3},
  {"created_at":"2026-11-30T05:37:08Z","conclusion":"failure","duration_s":3},
  {"created_at":"2026-11-29T04:57:55Z","conclusion":"failure","duration_s":3},
  {"created_at":"2026-11-28T05:49:28Z","conclusion":"failure","duration_s":3}
]
```

### B. Remote Workflow List
```json
[
  {"name":"pages-build-deployment","state":"active","path":"dynamic/pages/pages-build-deployment"},
  {"name":"Generate Pac-Man Game","state":"deleted","path":".github/workflows/main.yml"}
]
```

### C. Repository Actions Permissions
```json
{"enabled":true,"allowed_actions":"all","sha_pinning_required":false}
```

### D. Project Link Verification (Sample)
```
✅ https://github.com/Hardik-Sankhla/relay-connect → 200
✅ https://github.com/Hardik-Sankhla/OpportunityOS → 200
❌ https://github.com/Hardik-Sankhla/emlpy → 404
❌ https://github.com/Hardik-Sankhla/Prolog → 404
❌ https://github.com/Hardik-Sankhla/Invoice-Extraction → 404
❌ https://github.com/Hardik-Sankhla/agent_observatory → 404
```

### E. Local Validation Results (Current)
```
Content Sync:        PASS (5 projects, 4 guides, 2 courses)
MkDocs Build:        PASS (built to config/site/)
Next.js Build:       PASS (14 static/SSG pages)
Profile Sync:        PASS (profile/README.md → README.md)
Secrets Scan:        CLEAN
Key External Links:  Portfolio 200, LinkedIn 200, GitHub 200, PeerList 403 (bot)
```

---

**End of Phase 0 Forensic Audit Report**  
**Next Step:** Await user decisions on Gates A–E, then proceed to Phase 1.