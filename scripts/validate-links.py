#!/usr/bin/env python3
"""
Link Validation Script
Validates external links in README files using HEAD requests.
"""
import re
import sys
import asyncio
import aiohttp
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).parent.parent
README = ROOT / "README.md"
PROFILE_README = ROOT / "profile" / "README.md"

# Links to skip (known to be flaky or require auth)
SKIP_PATTERNS = [
    r"peerlist\.io",  # Returns 403 for bots
    r"mailto:",
    r"^#",  # Anchor links
]

# Expected working domains
EXPECTED_DOMAINS = {
    "github.com",
    "linkedin.com",
    "hardik-sankhla.vercel.app",
    "raw.githubusercontent.com",
}

async def check_link(session, url, timeout=10):
    """Check a single URL with HEAD request."""
    parsed = urlparse(url)
    
    # Skip patterns
    for pattern in SKIP_PATTERNS:
        if re.search(pattern, url):
            return url, "skipped", f"Matched skip pattern: {pattern}"
    
    # Only check HTTP/HTTPS
    if parsed.scheme not in ("http", "https"):
        return url, "skipped", f"Non-HTTP scheme: {parsed.scheme}"
    
    try:
        async with session.head(url, timeout=timeout, allow_redirects=True) as resp:
            status = resp.status
            if 200 <= status < 400:
                return url, "ok", f"HTTP {status}"
            elif status == 403:
                # Some sites block HEAD but allow GET
                async with session.get(url, timeout=timeout, allow_redirects=True) as resp2:
                    if 200 <= resp2.status < 400:
                        return url, "ok", f"GET HTTP {resp2.status}"
                return url, "warning", f"HTTP 403 (may work in browser)"
            elif status == 404:
                return url, "error", f"HTTP 404 Not Found"
            else:
                return url, "warning", f"HTTP {status}"
    except asyncio.TimeoutError:
        return url, "error", "Timeout"
    except aiohttp.ClientError as e:
        return url, "error", f"Connection error: {e}"
    except Exception as e:
        return url, "error", f"Unexpected error: {e}"

def extract_links(content):
    """Extract all markdown links and images."""
    pattern = r'!?\[([^\]]*)\]\(([^)]+)\)'
    return re.findall(pattern, content)

async def main():
    print("🔍 Validating external links...")
    
    # Read files
    content = README.read_text(encoding="utf-8")
    profile_content = PROFILE_README.read_text(encoding="utf-8")
    
    # Extract unique URLs
    all_links = set()
    for text, url in extract_links(content):
        all_links.add(url)
    for text, url in extract_links(profile_content):
        all_links.add(url)
    
    # Filter to external HTTP links
    external_links = [u for u in all_links if urlparse(u).scheme in ("http", "https")]
    
    print(f"  Found {len(external_links)} external links to check")
    
    # Check links concurrently
    connector = aiohttp.TCPConnector(limit=10)
    timeout = aiohttp.ClientTimeout(total=30)
    
    async with aiohttp.ClientSession(connector=connector, timeout=timeout) as session:
        tasks = [check_link(session, url) for url in sorted(external_links)]
        results = await asyncio.gather(*tasks)
    
    # Report results
    errors = []
    warnings = []
    ok_count = 0
    skipped_count = 0
    
    for url, status, message in results:
        if status == "ok":
            ok_count += 1
            print(f"  ✅ {url}")
        elif status == "warning":
            warnings.append((url, message))
            print(f"  ⚠️  {url} - {message}")
        elif status == "error":
            errors.append((url, message))
            print(f"  ❌ {url} - {message}")
        elif status == "skipped":
            skipped_count += 1
            print(f"  ⏭️  {url} - {message}")
    
    print()
    print(f"Summary: {ok_count} OK, {len(warnings)} warnings, {len(errors)} errors, {skipped_count} skipped")
    
    if errors:
        print("\n❌ Failed links:")
        for url, msg in errors:
            print(f"  - {url}: {msg}")
        return 1
    
    return 0

if __name__ == "__main__":
    try:
        sys.exit(asyncio.run(main()))
    except ImportError:
        print("⚠️  aiohttp not installed, skipping async link check")
        print("  Install with: pip install aiohttp")
        sys.exit(0)