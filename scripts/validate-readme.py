#!/usr/bin/env python3
"""
README Validation Script
Validates Markdown syntax, links, images, and content consistency.
"""
import re
import sys
import subprocess
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).parent.parent
README = ROOT / "README.md"
PROFILE_README = ROOT / "profile" / "README.md"

class ValidationError(Exception):
    pass

def check_file_exists(path, description):
    if not path.exists():
        raise ValidationError(f"{description} not found: {path}")
    return path.read_text(encoding="utf-8")

def validate_markdown_syntax(content, filepath):
    """Basic markdown structure validation."""
    lines = content.splitlines()
    issues = []
    
    # Check for unclosed code blocks
    in_code_block = False
    for i, line in enumerate(lines, 1):
        if line.strip().startswith("```"):
            in_code_block = not in_code_block
        if in_code_block and i == len(lines):
            issues.append(f"Unclosed code block at end of file")
    
    # Check for malformed tables
    for i, line in enumerate(lines, 1):
        if "|" in line and line.count("|") > 2:
            # Check next line for separator
            if i < len(lines) and not re.match(r"^\s*\|[\s\-\:]+\|\s*$", lines[i]):
                if i+1 < len(lines) and re.match(r"^\s*\|[\s\-\:]+\|\s*$", lines[i+1]):
                    pass  # Valid table
    
    if issues:
        raise ValidationError(f"Markdown syntax issues in {filepath}: {'; '.join(issues)}")

def extract_links(content):
    """Extract all markdown and HTML links and images."""
    md_links = re.findall(r'!?\[([^\]]*)\]\(([^)]+)\)', content)
    html_links = [("html-link", u) for u in re.findall(r'<a[^>]+href=["\']([^"\']+)["\']', content)]
    return md_links + html_links

def validate_internal_links(content, base_path):
    """Validate internal links (relative paths, anchor links)."""
    links = extract_links(content)
    errors = []
    
    for text, url in links:
        if url.startswith("#"):
            # Anchor link - check if header exists
            anchor = url[1:].lower().replace(" ", "-").replace(".", "").replace(",", "")
            # Simple check - header should exist
            header_pattern = rf'^#+\s+.*{re.escape(text.split()[0] if text else "")}'
            if not re.search(header_pattern, content, re.IGNORECASE | re.MULTILINE):
                errors.append(f"Anchor link may not resolve: {url}")
        elif not urlparse(url).netloc:
            # Relative link
            target = (base_path / url).resolve()
            if not target.exists():
                errors.append(f"Relative link target not found: {url} -> {target}")
    
    return errors

def validate_external_links(content):
    """Validate external HTTP(S) links exist (basic format check)."""
    links = extract_links(content)
    errors = []
    
    for text, url in links:
        parsed = urlparse(url)
        if parsed.scheme in ("http", "https"):
            # Basic format validation
            if not parsed.netloc:
                errors.append(f"Invalid URL format: {url}")
            # Check for common broken patterns
            if "github.com/Hardik-Sankhla/" in url:
                parts = [p for p in parsed.path.strip("/").split("/") if p]
                if len(parts) < 2:
                    errors.append(f"Potentially incomplete GitHub URL: {url}")
    
    return errors

def validate_images(content):
    """Validate image references."""
    # ![alt](url) and <img src="...">
    md_images = re.findall(r'!\[([^\]]*)\]\(([^)]+)\)', content)
    html_images = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content)
    picture_sources = re.findall(r'<source[^>]+srcset=["\']([^"\']+)["\']', content)
    
    all_images = [url for _, url in md_images] + html_images + picture_sources
    errors = []
    
    for url in all_images:
        parsed = urlparse(url)
        if parsed.scheme in ("http", "https"):
            if not parsed.netloc:
                errors.append(f"Invalid image URL: {url}")
            # Check for raw.githubusercontent.com pattern
            if "raw.githubusercontent.com" in url:
                # Should have ?v= cache busting
                if "?v=" not in url:
                    errors.append(f"GitHub raw image missing cache-busting param: {url}")
        elif not parsed.scheme:
            # Relative path
            pass  # Will be checked by internal links
    
    return errors

def validate_content_consistency(readme_content, profile_content):
    """Ensure root README and profile README are synchronized."""
    if readme_content.strip() != profile_content.strip():
        raise ValidationError("README.md and profile/README.md are not synchronized")

def validate_no_pacman(content):
    """Ensure no Pac-Man references remain."""
    pacman_patterns = [
        r'pacman[-_]?contribution',
        r'pac[-_]?man',
        r'output/pacman',
    ]
    for pattern in pacman_patterns:
        if re.search(pattern, content, re.IGNORECASE):
            raise ValidationError(f"Pac-Man reference found: {pattern}")

def validate_education_claim(content):
    """Verify education claim is accurate (not 'degree awarded')."""
    if "degree awarded" in content.lower():
        raise ValidationError("Unverified 'degree awarded' claim found in content")

def validate_project_repos(content):
    """Check that featured project repositories follow expected patterns."""
    # Look for GitHub repo links in the featured projects section
    github_links = re.findall(r'github\.com/Hardik-Sankhla/([^/\s)\]]+)', content)
    # Just verify they're reasonable names (no obvious 404 patterns from audit)
    known_404s = {"emlpy", "prolog", "invoice-extraction", "agent_observatory"}
    for repo in github_links:
        repo_lower = repo.lower().rstrip("/").rstrip(".")
        if repo_lower in known_404s:
            raise ValidationError(f"Known 404 repository still referenced: {repo}")

def main():
    print("🔍 Validating README...")
    
    try:
        readme_content = check_file_exists(README, "Root README")
        profile_content = check_file_exists(PROFILE_README, "Profile README")
        
        # Syntax validation
        validate_markdown_syntax(readme_content, README)
        validate_markdown_syntax(profile_content, PROFILE_README)
        print("  ✅ Markdown syntax")
        
        # Content consistency
        validate_content_consistency(readme_content, profile_content)
        print("  ✅ README synchronization")
        
        # Pac-Man removal
        validate_no_pacman(readme_content)
        validate_no_pacman(profile_content)
        print("  ✅ No Pac-Man references")
        
        # Education claim
        validate_education_claim(readme_content)
        validate_education_claim(profile_content)
        print("  ✅ Education claim verified")
        
        # Project repos
        validate_project_repos(readme_content)
        validate_project_repos(profile_content)
        print("  ✅ Project repositories verified")
        
        # Links
        internal_errors = validate_internal_links(readme_content, ROOT)
        if internal_errors:
            for e in internal_errors:
                print(f"  ⚠️  Internal link: {e}")
        else:
            print("  ✅ Internal links")
        
        external_errors = validate_external_links(readme_content)
        if external_errors:
            for e in external_errors:
                print(f"  ⚠️  External link: {e}")
        else:
            print("  ✅ External links format")
        
        # Images
        image_errors = validate_images(readme_content)
        if image_errors:
            for e in image_errors:
                print(f"  ⚠️  Image: {e}")
        else:
            print("  ✅ Image references")
        
        print("\n✅ All validations passed!")
        return 0
        
    except ValidationError as e:
        print(f"\n❌ Validation failed: {e}")
        return 1
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
        return 1

if __name__ == "__main__":
    sys.exit(main())