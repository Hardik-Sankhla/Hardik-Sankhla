# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| Latest main branch | ✅ |

## Reporting a Vulnerability

Please report security vulnerabilities via GitHub Security Advisories:

1. Go to the repository's Security tab
2. Click "Report a vulnerability"
3. Fill in the details

We will acknowledge receipt within 48 hours and provide a timeline for fixes.

## Security Practices

- No secrets in code or git history
- Environment variables for all sensitive configuration
- Dependencies updated via Dependabot
- Regular dependency audits
- Content Security Policy headers in production
- HTTPS enforced on all deployments

## Scope

This policy covers:
- The web application (`/apps/web`)
- Validation scripts (`/scripts/`)
- Documentation and content
- GitHub Actions workflows

Out of scope:
- Third-party services (GitHub, Vercel, etc.)
- User-provided content in issues/PRs
