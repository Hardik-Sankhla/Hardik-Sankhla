# Antigravity IDE Prompt — GitHub Profile Complete Redesign + Maintenance

Copy this entire prompt and paste it into Antigravity IDE after opening `/home/hardik-sankhla/github-profile-audit`.

---

## PROMPT FOR ANTIGRAVITY IDE

```
You are working on the GitHub profile repository at /home/hardik-sankhla/github-profile-audit (Hardik-Sankhla/Hardik-Sankhla).

CURRENT STATE (already on main branch, pushed to GitHub):
- Root README.md and profile/README.md are synced (profile is authoritative)
- 9 SVG assets in assets/profile/: hero (dark/light/static), architecture (animated/static), tech-stack (animated/static)
- Profile sections: Hero, Current Engineering Focus, System Architecture, Featured Projects (5), Technical Ecosystem (9 categories), Engineering Journey, Currently Building, Connect
- Education claim corrected: "Degree completion / final academic documentation pending verification"
- Pac-Man completely removed
- Validation scripts exist and pass locally

PROBLEM: The profile still doesn't look "exceptionally beautiful" — it looks generic/terminal-heavy. Need a complete visual transformation.

---

## TASK 1: CREATIVE REDESIGN (Choose and implement ONE concept)

Read ANTIGRAVITY_TASK.md for 3 full concepts. Implement **Concept 3: "Kinetic Bento"** — it's the most modern, approachable, and visually distinctive for a developer portfolio.

### Concept 3 Requirements:
**Visual Identity:** Modern SaaS/tactile (Linear/Raycast/Vercel style) — rounded Bento boxes, soft depth, gradient accents, approachable but deeply technical

**Color System:**
- Dark: bg-canvas `#09090B`, bg-bento `#18181B`, border `#27272A`, text `#FAFAFA`, muted `#A1A1AA`, gradient violet `#8B5CF6` → cyan `#06B6D4`
- Light: bg-canvas `#FAFAFA`, bg-bento `#FFFFFF`, border `#E4E4E7`, text `#09090B`, muted `#71717A`, gradient violet `#7C3AED` → cyan `#0891B2`

**Typography:**
- UI: Plus Jakarta Sans / Inter (SemiBold 600)
- Code: Fira Code / JetBrains Mono

**Layout:**
- Hero: Rounded Bento terminal (840×210, rx=16) with top-edge gradient highlight
- Architecture: 4-card Bento flow (840×260) — vertical pillars with curved Bezier connectors
- Tech Stack: 3×3 Bento Mosaic (268×110 each, auto-wrap via inline-block)
- Projects: 1+2+2 Bento Grid (flagship full-width, then 2×2 cards)

**Components to Create:**
1. **Hero Bento Card** — Dark/light adaptive, subtle radial glow behind prompt, animated gradient top border
2. **Architecture Flow** — 4 vertical pillars with icons, layer names, responsibilities; curved Bezier SVG paths between them with flowing particles
3. **Tech Stack Mosaic** — 9 compact rounded tiles (268×110), each with colored category dot, title, 3-4 pill badges (rx=6)
4. **Project Cards** — Title, role badge (Engine/Platform/CLI), 2-line summary, bottom-aligned stack pills
5. **Consistent Badge System** — Pill badges for: Primary (gradient), AI/ML Core (violet), ML Specialized (amber), Exposure (subtle)

**Animations (SVG/CSS only, with static fallbacks):**
- Hero: Gradient shimmer on top border (6s CSS @keyframes), breathing radial glow (4s ease-in-out)
- Architecture: Bezier flow particles (animateMotion), subtle card entrance stagger
- Tech Stack: Stagger-in entrance, hover lift (transform: translateY(-2px))
- All animations: @media (prefers-reduced-motion) { animation: none; }

**Theme Switching:** Use `<picture><source media="(prefers-color-scheme: dark)">` in README + SVG-internal `@media` for inline SVG elements

**Mobile:** All SVGs use viewBox + width="100%"; inline-block `<img width="268">` for auto-stack; text readable at 375px

---

## TASK 2: IMPLEMENTATION STEPS

1. **Backup current assets** — copy assets/profile/ to assets/profile/backup-<timestamp>/
2. **Create new SVGs** — Replace all 6 animated + 3 static SVGs with Concept 3 designs
3. **Update profile/README.md** — Restructure Markdown to match new layout (Bento Mosaic tables, new section ordering)
4. **Sync to root** — Run `node scripts/sync-profile-readme.mjs`
5. **Validate** — Run all 3 validation scripts:
   - `python scripts/validate-readme.py`
   - `python scripts/validate-svgs.py`  
   - `python scripts/validate-links.py`
6. **Commit & Push** — `git add -A && git commit -m "feat: Kinetic Bento redesign - complete visual transformation" && git push origin main`

---

## TASK 3: MAINTENANCE AUTOMATION (Set up for ongoing)

The repo already has:
- `scripts/daily-maintenance.py` — Comprehensive health checks (runs at 09:00 IST via Hermes)
- `.hermes/cron/github-profile-maintenance.timer` — systemd timer
- `.github/workflows/profile-validation.yml` — CI workflow (blocked by GitHub billing, but config is correct)

**Enhance maintenance by:**
1. Adding a **visual regression check** to daily-maintenance.py that compares current SVGs against approved baselines
2. Adding a **link rot detector** that pings all project URLs and badge endpoints
3. Creating a **monthly creative refresh task** that suggests new "Currently Building" projects based on repo activity
4. Ensuring the **Hermes daily report** includes visual asset health (SVG validity, file sizes, theme rendering)

---

## CONSTRAINTS (NON-NEGOTIABLE)

- ✅ Zero JavaScript
- ✅ Zero external images (all SVGs self-contained in repo)
- ✅ Dark/Light via @media (prefers-color-scheme)
- ✅ Mobile responsive (viewBox + width="100%", inline-block auto-wrap)
- ✅ No paid APIs (only 4 shields.io badges)
- ✅ Professional credibility (no fake stats, verified projects only)
- ✅ SVG size < 500KB each
- ✅ Static fallbacks for every animated SVG
- ✅ All validation scripts must pass

---

## DELIVERABLES

After completion, the profile at https://github.com/Hardik-Sankhla should show:
1. A stunning Kinetic Bento hero that feels like a premium dev tool landing page
2. An architecture diagram that's actually understandable and beautiful
3. A tech stack that's scannable, categorized, and visually satisfying
4. Project cards that tell a story at a glance
5. Perfect dark/light/theme switching
5. Mobile that doesn't break
6. Zero broken links, zero Pac-Man, zero fake data

---

## START NOW

Begin by:
1. Reading the current profile/README.md and all SVGs in assets/profile/
2. Creating the backup
3. Designing and implementing the new SVG assets for Concept 3
4. Updating the README structure
5. Running validation
6. Committing and pushing

The goal: **When anyone opens github.com/Hardik-Sankhla, they immediately see a credible engineer building real AI systems — not a generic README.**
```

---

## Quick Commands for You

```bash
# 1. Open in Antigravity IDE
antigravity-ide
# File → Open Folder → /home/hardik-sankhla/github-profile-audit

# 2. Paste the prompt above into the IDE chat

# 3. After IDE completes, verify locally:
cd /home/hardik-sankhla/github-profile-audit
node scripts/sync-profile-readme.mjs
python scripts/validate-readme.py
python scripts/validate-svgs.py
python scripts/validate-links.py

# 4. Hard refresh GitHub profile
# Ctrl+Shift+R on https://github.com/Hardik-Sankhla
```