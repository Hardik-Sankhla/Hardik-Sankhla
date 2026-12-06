# Antigravity IDE Task — GitHub Profile Creative Enhancement

**Repository:** `/home/hardik-sankhla/github-profile-audit`  
**Branch:** `main` (already pushed to GitHub)  
**Goal:** Transform the current profile README into an "exceptionally different, creative, and beautiful" living developer portfolio

---

## Current State (Already Live)
- **Hero:** Terminal-style with animated gradient text, typewriter effect, floating skill tags
- **Architecture:** 4-layer diagram (Applications → API Gateway → AI/ML Services → Data & Infra) with cross-cutting Observability & Security
- **Tech Ecosystem:** 9-category tech stack with proficiency badges (Primary, AI/ML Core, ML Specialized, Exposure)
- **Featured Projects:** 5 verified (3 Tier 1 canonical + 2 Tier 2 public)
- **Engineering Journey:** Phased experience with pay type clarity
- **Education:** "Degree completion / final academic documentation pending verification"
- **Currently Building:** 3 active projects
- **Connect:** 4 badge links

---

## 3 Creative Concepts (Choose One)

### Concept 1: "Obsidian Telemetry" — Cyber-Industrial Systems Console
**Vibe:** Mission-control dashboard for a systems architect

**Color Palette:**
| Token | Dark | Light |
|-------|------|-------|
| `bg-canvas` | `#0B0E14` | `#F4F6F9` |
| `bg-surface` | `#121722` | `#FFFFFF` |
| `border-hairline` | `#232B3A` | `#D8DEE9` |
| `text-primary` | `#E6EDF3` | `#1F2328` |
| `text-muted` | `#8B949E` | `#59636E` |
| `accent-primary` | `#00E5FF` | `#0969DA` |
| `accent-status` | `#3FB950` | `#1A7F37` |

**Typography:**
- Headers: `Inter` (Bold, -0.02em tracking)
- Telemetry/Code: `JetBrains Mono` (Uppercase 0.75rem, 0.08em letter-spacing)

**Layout:**
- Hero: 840×220 SVG terminal with macOS traffic lights
- Architecture: 840×320 horizontal 4-layer pipeline
- Tech Stack: 3×3 Markdown table grid
- Projects: Asymmetric 2+3 layout

**Components:**
- Terminal Hero with live radar/sparkline
- 4 rack-mounted blades with vertical bus lines
- Mini-module cards (01-09 indices)
- Project cards with corner-bracket frames

**Animations (SVG/CSS only):**
- Blinking terminal cursor (CSS keyframes)
- Data-flow pulses on architecture connectors (`<animateMotion>`)
- Status LED pulse (0.4 → 1.0 opacity)

---

### Concept 2: "Swiss Blueprint" — Editorial Technical Grid
**Vibe:** 1960s Swiss typographic grids + architectural blueprints

**Color Palette:**
| Token | Light (Primary) | Dark |
|-------|-----------------|------|
| `bg-canvas` | `#FAF9F6` | `#141413` |
| `bg-surface` | `#F0EEE9` | `#1E1E1C` |
| `border-grid` | `#1A1A1A` | `#E5E3DC` |
| `text-primary` | `#111111` | `#F5F4F0` |
| `text-muted` | `#666660` | `#9E9C94` |
| `accent-signal` | `#FF3B00` | `#FF5722` |

**Typography:**
- Display: `Helvetica Neue` / `Inter` (Heavy for numbers 01-05)
- Technical: `IBM Plex Mono` / `SF Mono`

**Layout:**
- Strict 12-column mental grid (840px master, 24px gutters)
- Hero: Typographic terminal, no fake chrome
- Architecture: Isometric/orthographic schematic (840×300)
- Tech Stack: 3-column bordered spec table
- Projects: Numbered editorial strips (01-05, 840×95 each)

**Components:**
- CLI block with orange `█` cursor + metadata column
- Blueprint wireframes with dashed construction lines
- Project strips with oversized indices

**Animations:**
- Blueprint draw-in (stroke-dashoffset, 1.8s once)
- Minimalist cursor blink (step-end)
- Zero looping distractions

---

### Concept 3: "Kinetic Bento" — Modern Tactile Modular
**Vibe:** Linear/Raycast/Vercel-style developer tool landing page

**Color Palette:**
| Token | Dark | Light |
|-------|------|-------|
| `bg-canvas` | `#09090B` | `#FAFAFA` |
| `bg-bento` | `#18181B` | `#FFFFFF` |
| `border-subtle` | `#27272A` | `#E4E4E7` |
| `text-primary` | `#FAFAFA` | `#09090B` |
| `text-muted` | `#A1A1AA` | `#71717A` |
| `accent-grad-start` | `#8B5CF6` | `#7C3AED` |
| `accent-grad-end` | `#06B6D4` | `#0891B2` |

**Typography:**
- UI: `Plus Jakarta Sans` / `Inter` (SemiBold 600)
- Code: `Fira Code`

**Layout:**
- Hero: Rounded Bento terminal (840×210, rx=16)
- Architecture: 4-card Bento flow (840×260) with curved Bezier connectors
- Tech Stack: 3×3 Bento Mosaic (268×110 each)
- Projects: 1+2+2 Bento Grid

**Components:**
- Terminal with subtle radial glow
- 4 vertical pillars with Bezier connectors
- Compact rounded tiles with colored dots + pill badges
- Project cards with role/type badges

**Animations:**
- Gradient shimmer on hero border (6s CSS)
- Bezier flow particles between pillars
- Breathing glow on hero radial gradient (4s ease-in-out)

---

## Hard Constraints (Must Obey)
1. **Zero JavaScript** — GitHub strips all JS
2. **Zero external images** — All assets self-contained SVGs in repo
3. **Dark/Light via:** `<picture><source media="(prefers-color-scheme: dark)">` OR SVG-internal `@media`
4. **Mobile responsive** — `viewBox` + `width="100%"`, inline-block `<img>` for auto-stack
5. **No paid APIs/services** — Only 4 shields.io badges allowed
6. **Professional credibility** — No fake stats, no fabricated projects
7. **SVG size** — Keep under 500KB each

---

## Implementation Notes for Antigravity IDE

### File Structure to Modify:
```
/home/hardik-sankhla/github-profile-audit/
├── profile/README.md          # Authoritative source
├── README.md                  # Root (synced from profile)
├── assets/profile/
│   ├── hero-dark.svg
│   ├── hero-light.svg
│   ├── hero-static.svg
│   ├── architecture.svg
│   ├── architecture-static.svg
│   ├── technology-stack.svg
│   └── technology-stack-static.svg
├── scripts/
│   ├── sync-profile-readme.mjs
│   ├── validate-readme.py
│   ├── validate-svgs.py
│   ├── validate-links.py
│   └── daily-maintenance.py
└── .github/workflows/profile-validation.yml
```

### Workflow:
1. **Pick a concept** (or blend elements)
2. **Redesign SVGs** — Replace assets in `assets/profile/` with new designs
3. **Update README** — Modify `profile/README.md` with new layout/Markdown
4. **Sync** — Run `node scripts/sync-profile-readme.mjs` to copy to root
5. **Validate** — Run `python scripts/validate-readme.py && python scripts/validate-svgs.py && python scripts/validate-links.py`
6. **Commit & Push** — `git add -A && git commit -m "feat: creative redesign - <concept-name>" && git push origin main`

### SVG Patterns That Work on GitHub:
```xml
<!-- Theme switching inside SVG -->
<style>
  @media (prefers-color-scheme: dark) { .bg { fill: #0d1117; } }
  @media (prefers-color-scheme: light) { .bg { fill: #ffffff; } }
</style>

<!-- Animations -->
<animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite"/>
<animateMotion path="M10,10 L100,100" dur="3s" repeatCount="indefinite"/>

<!-- Gradients -->
<linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stop-color="#8B5CF6"/>
  <stop offset="100%" stop-color="#06B6D4"/>
</linearGradient>
```

---

## Next Steps for You
1. Open this repo in Antigravity IDE: `antigravity-ide` → File → Open Folder → `/home/hardik-sankhla/github-profile-audit`
2. Review the 3 concepts above
3. Tell the IDE: *"Implement Concept [1/2/3] for the GitHub profile README"*
4. The IDE will create new SVGs, update the README, run validation, and commit

---

## Quick Validation Commands (Run After Changes)
```bash
cd /home/hardik-sankhla/github-profile-audit
node scripts/sync-profile-readme.mjs
python scripts/validate-readme.py
python scripts/validate-svgs.py
python scripts/validate-links.py
```

All must pass before pushing.