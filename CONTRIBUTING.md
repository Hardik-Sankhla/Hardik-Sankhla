# Contributing

Thank you for considering contributing to this repository!

## For AI Agents

This repository follows agent-governed workflows. Before making changes:

1. Read `/system/AGENT_PROTOCOL.md` — single entry point for all agent operations
2. Read scope files in `/system/instructions/`:
   - `content.instructions.md` — content updates
   - `web.instructions.md` — web app changes
   - `docs.instructions.md` — documentation
   - `guides.instructions.md` — guide maintenance
   - `profile.instructions.md` — profile updates
3. Run pre-push validation (see `/system/blocks/pre-push-validation.md`)

## For Human Contributors

### Development Setup

See `DEVELOPMENT.md` for full setup instructions.

```bash
# Quick start
cd apps/web && npm install
pip install -r requirements.txt
npm run dev
```

### Making Changes

1. **Content updates** — Edit markdown in `/content/` (projects, guides, courses, blogs)
2. **Web app** — Modify components in `/apps/web/components/`, pages in `/apps/web/app/`
3. **Documentation** — Update `/apps/docs/` and `/config/mkdocs.yml`
4. **Profile** — Edit `/profile/README.md` and `/README.md` (kept in sync)

### Validation

Run all validations before pushing:

```bash
# Content sync
node scripts/sync-content.mjs

# Validation scripts
python scripts/validate-readme.py
python scripts/validate-svgs.py
python scripts/validate-links.py

# Web app
cd apps/web && npm run build && npm run lint
```

### Pull Request Process

1. Keep changes minimal and focused
2. All CI checks must pass (Profile Validation CI)
3. Follow the pre-push validation checklist in `/system/blocks/pre-push-validation.md`
4. No branch creation unless explicitly requested
5. Main is the only branch — no feature branches

## Code Style

- TypeScript strict mode enforced
- ESLint + Prettier for formatting
- Follow existing component patterns
- Keep components small and focused
- Use semantic HTML and accessibility attributes

## Security

- No secrets in code — use environment variables
- Report vulnerabilities via GitHub Security Advisories
- Dependencies updated via Dependabot

## Questions?

Open an issue or reach out via email: datascientist.hardiksankhla@gmail.com
