#!/usr/bin/env python3
"""
Link Validation Script
Validates external links (Markdown + HTML anchors/images/sources) in README files.
"""
import asyncio
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

import aiohttp

ROOT = Path(__file__).parent.parent
README = ROOT / "README.md"
PROFILE_README = ROOT / "profile" / "README.md"

SKIP_PATTERNS = [
    r"peerlist\.io",
    r"mailto:",
    r"^#",
]

RAW_PREFIX = "https://raw.githubusercontent.com/Hardik-Sankhla/Hardik-Sankhla/main/"


async def check_link(session, url, timeout=10):
    """Check a single URL with HEAD/GET request or local mirror verification for raw assets."""
    parsed = urlparse(url)

    for pattern in SKIP_PATTERNS:
        if re.search(pattern, url):
            return url, "skipped", f"Matched skip pattern: {pattern}"

    if parsed.scheme not in ("http", "https"):
        return url, "skipped", f"Non-HTTP scheme: {parsed.scheme}"

    # Verify local file presence for repo raw.githubusercontent.com assets
    if url.startswith(RAW_PREFIX):
        rel_path = url[len(RAW_PREFIX):].split("?")[0]
        local_target = ROOT / rel_path
        if not local_target.exists():
            return url, "error", f"Local asset missing for raw URL: {rel_path}"
        return url, "ok", f"Local asset verified ({rel_path})"

    headers = {"User-Agent": "Hardik-Sankhla-Profile-Validator/1.0"}
    try:
        async with session.head(url, timeout=timeout, allow_redirects=True, headers=headers) as resp:
            status = resp.status
            if 200 <= status < 400:
                return url, "ok", f"HTTP {status}"
            if status in (403, 405, 999):
                async with session.get(url, timeout=timeout, allow_redirects=True, headers=headers) as resp2:
                    if 200 <= resp2.status < 400:
                        return url, "ok", f"GET HTTP {resp2.status}"
                    if resp2.status in (403, 999):
                        return url, "warning", f"HTTP {resp2.status} (bot protection; verify in browser)"
                return url, "warning", f"HTTP {status} (may work in browser)"
            if status == 404:
                return url, "error", "HTTP 404 Not Found"
            return url, "warning", f"HTTP {status}"
    except asyncio.TimeoutError:
        return url, "error", "Timeout"
    except aiohttp.ClientError as e:
        return url, "error", f"Connection error: {e}"
    except Exception as e:
        return url, "error", f"Unexpected error: {e}"


def extract_links(content):
    """Extract all markdown, nested-badge, and HTML links, images, and picture sources."""
    urls = set()
    for url in re.findall(r'https?://[^\s\)\"\'<>]+', content):
        urls.add(url.rstrip(".,;"))
    for url in re.findall(r'\]\((mailto:[^)]+)\)', content):
        urls.add(url)
    return urls


async def main():
    print("🔍 Validating external links...")

    content = README.read_text(encoding="utf-8")
    profile_content = PROFILE_README.read_text(encoding="utf-8")

    all_links = extract_links(content) | extract_links(profile_content)
    external_links = [u for u in all_links if urlparse(u).scheme in ("http", "https")]

    print(f"  Found {len(external_links)} external links to check")

    connector = aiohttp.TCPConnector(limit=10)
    timeout = aiohttp.ClientTimeout(total=30)

    async with aiohttp.ClientSession(connector=connector, timeout=timeout) as session:
        tasks = [check_link(session, url) for url in sorted(external_links)]
        results = await asyncio.gather(*tasks)

    errors = []
    warnings = []
    ok_count = 0
    skipped_count = 0

    for url, status, message in results:
        if status == "ok":
            ok_count += 1
            print(f"  ✅ {url} ({message})")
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
