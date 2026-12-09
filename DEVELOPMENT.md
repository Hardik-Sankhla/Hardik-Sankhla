# Development Setup

## Prerequisites

- Node.js 20+ (use `.nvmrc` with `nvm use`)
- Python 3.11+ (use `.python-version` with `pyenv local`)
- pnpm (recommended) or npm

## Quick Start

```bash
# Clone and enter
git clone https://github.com/Hardik-Sankhla/Hardik-Sankhla.git
cd Hardik-Sankhla

# Install Node dependencies
cd apps/web
pnpm install  # or npm install
cd ../..

# Install Python dependencies
pip install -r requirements.txt

# Run validation pipeline
node scripts/sync-content.mjs
python scripts/validate-readme.py
python scripts/validate-svgs.py
python scripts/validate-links.py
```

## Web App Development

```bash
cd apps/web

# Development server
pnpm dev

# Production build
pnpm build

# Lint
pnpm lint

# Type check
pnpm type-check
```

## Documentation

```bash
# Build MkDocs site
pip install mkdocs mkdocs-material mkdocs-git-revision-date-localized-plugin mkdocs-git-committers-plugin-2
mkdocs build -f config/mkdocs.yml

# Serve locally
mkdocs serve -f config/mkdocs.yml
```

## Validation Pipeline

Run all validations locally before pushing:

```bash
# Content sync (generates apps/web/generated/projects.json)
node scripts/sync-content.mjs

# README validation
python scripts/validate-readme.py

# SVG validation
python scripts/validate-svgs.py

# Link validation (async, requires network)
python scripts/validate-links.py

# Full validation (what CI runs)
python -c "
import sys
with open('README.md') as f1, open('profile/README.md') as f2:
    if f1.read() != f2.read():
        print('ERROR: README files not synchronized')
        sys.exit(1)
print('README files synchronized')
"
```

## CI/CD Triggers

The Profile Validation CI runs on:
- Push to `main` branch (paths: README.md, profile/README.md, assets/profile/**, scripts/validate-*.py, .github/workflows/profile-validation.yml)
- Pull requests to `main`
- Manual workflow dispatch

## Adding Content

1. Projects: Add markdown to `/content/projects/*.md`
2. Guides: Add markdown to `/content/guides/*.md`
3. Courses: Add markdown to `/content/courses/*.md`
4. Blog posts: Add markdown to `/content/blogs/*.md`

Run `node scripts/sync-content.mjs` after adding content to regenerate the projects JSON.

## Asset Management

- SVGs go in `/assets/profile/` (hero, architecture, projects, tech)
- Provide both `.svg` and `-static.svg` variants
- Run `python scripts/validate-svgs.py` to validate

## Pre-Push Checklist

From `/system/blocks/pre-push-validation.md`:

- [ ] `node scripts/sync-content.mjs` passes
- [ ] `pnpm run build` in `/apps/web` passes
- [ ] `pnpm run lint` in `/apps/web` passes
- [ ] `mkdocs build -f config/mkdocs.yml` passes
- [ ] All validation scripts pass locally
- [ ] Markdown links resolve and render correctly
