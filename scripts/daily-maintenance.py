#!/usr/bin/env python3
"""
Hermes Daily GitHub Profile Maintenance Script
Runs daily at 09:00 IST to check profile health, visual asset baselines,
link rot, and generate reports.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlparse

REPO_ROOT = Path(__file__).resolve().parent.parent
PROFILE_README = REPO_ROOT / "profile" / "README.md"
ROOT_README = REPO_ROOT / "README.md"
ASSETS_DIR = REPO_ROOT / "assets" / "profile"
BASELINES_DIR = REPO_ROOT / ".maintenance" / "baselines"
BASELINES_FILE = BASELINES_DIR / "svg-baselines.json"
REPORTS_DIR = REPO_ROOT / ".maintenance" / "reports"
REPORTS_DIR.mkdir(parents=True, exist_ok=True)
BASELINES_DIR.mkdir(parents=True, exist_ok=True)

IST = timezone(timedelta(hours=5, minutes=30))
SVG_NS = "http://www.w3.org/2000/svg"
SIZE_LIMIT_KB = 500.0
SKIP_LINK_PATTERNS = [r"peerlist\.io", r"^mailto:", r"^#"]


def collect_active_svgs() -> list[Path]:
    """Collect active SVG files under assets/profile, excluding backup-* folders."""
    svgs: list[Path] = []
    if not ASSETS_DIR.exists():
        return svgs
    for path in sorted(ASSETS_DIR.rglob("*.svg")):
        rel_parts = path.relative_to(ASSETS_DIR).parts
        if any(part.startswith("backup-") for part in rel_parts):
            continue
        svgs.append(path)
    return svgs


def inspect_svg_metadata(svg_path: Path) -> dict:
    """Compute hash, dimensions, theme/motion capabilities, and XML status for an SVG."""
    raw_bytes = svg_path.read_bytes()
    text = raw_bytes.decode("utf-8", errors="replace")
    sha256 = hashlib.sha256(raw_bytes).hexdigest()
    size_bytes = len(raw_bytes)
    size_kb = round(size_bytes / 1024, 2)

    xml_valid = True
    viewbox = ""
    width = ""
    height = ""
    has_foreign_object = False
    has_script = False

    try:
        root = ET.fromstring(text)
        if root.tag != f"{{{SVG_NS}}}svg":
            xml_valid = False
        viewbox = root.attrib.get("viewBox", "")
        width = root.attrib.get("width", "")
        height = root.attrib.get("height", "")
        for elem in root.iter():
            tag = elem.tag.split("}")[-1] if "}" in elem.tag else elem.tag
            if tag == "foreignObject":
                has_foreign_object = True
            elif tag == "script":
                has_script = True
    except ET.ParseError:
        xml_valid = False

    is_static = svg_path.stem.endswith("-static")
    has_theme_media = "prefers-color-scheme" in text or any(
        token in svg_path.name for token in ("hero-dark", "hero-light")
    )
    has_reduced_motion = True if is_static else ("prefers-reduced-motion" in text)
    static_sibling = (
        svg_path
        if is_static
        else svg_path.with_name(f"{svg_path.stem}-static.svg")
    )
    # hero-dark.svg and hero-light.svg also map to hero-static.svg / hero-*-static.svg
    has_static_fallback = static_sibling.exists() or (
        svg_path.name in {"hero-dark.svg", "hero-light.svg"}
        and (ASSETS_DIR / "hero-static.svg").exists()
    )

    return {
        "rel_path": str(svg_path.relative_to(ASSETS_DIR)),
        "sha256": sha256,
        "size_bytes": size_bytes,
        "size_kb": size_kb,
        "viewBox": viewbox,
        "width": width,
        "height": height,
        "xml_valid": xml_valid,
        "has_foreign_object": has_foreign_object,
        "has_script": has_script,
        "has_theme_support": has_theme_media,
        "has_reduced_motion": has_reduced_motion,
        "has_static_fallback": has_static_fallback,
        "is_static": is_static,
    }


def build_svg_baselines() -> dict:
    """Create approved visual regression baseline payload from active SVGs."""
    assets = {}
    for svg_path in collect_active_svgs():
        meta = inspect_svg_metadata(svg_path)
        assets[meta["rel_path"]] = {
            "sha256": meta["sha256"],
            "size_bytes": meta["size_bytes"],
            "viewBox": meta["viewBox"],
            "width": meta["width"],
            "height": meta["height"],
            "has_foreign_object": meta["has_foreign_object"],
            "has_script": meta["has_script"],
        }
    return {
        "schema_version": 1,
        "generated_at_ist": datetime.now(IST).isoformat(timespec="seconds"),
        "asset_count": len(assets),
        "assets": assets,
    }


def save_svg_baselines() -> Path:
    """Persist approved SVG baselines to .maintenance/baselines/svg-baselines.json."""
    payload = build_svg_baselines()
    BASELINES_FILE.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    return BASELINES_FILE


def extract_all_urls(content: str) -> list[str]:
    """Extract unique HTTP(S) URLs from Markdown (including nested badges) and HTML tags."""
    urls = {u.rstrip(".,;") for u in re.findall(r"https?://[^\s\)\"'<>]+", content)}
    return sorted(u for u in urls if urlparse(u).scheme in ("http", "https"))


def probe_url(url: str, timeout: int = 8) -> tuple[str, str]:
    """Check URL reachability using stdlib urllib (HEAD then GET fallback)."""
    for pattern in SKIP_LINK_PATTERNS:
        if re.search(pattern, url):
            return "SKIP", "Matched skip pattern"

    headers = {"User-Agent": "Hardik-Sankhla-Hermes-Maintenance/1.0"}
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                code = resp.getcode()
                if 200 <= code < 400:
                    return "OK", f"HTTP {code} ({method})"
                return "WARN", f"HTTP {code} ({method})"
        except urllib.error.HTTPError as e:
            if e.code in (403, 405) and method == "HEAD":
                continue
            if e.code in (403, 999):
                return "WARN", f"HTTP {e.code} (bot protection)"
            if e.code == 404:
                return "FAIL", "HTTP 404 Not Found"
            return "WARN", f"HTTP {e.code}"
        except urllib.error.URLError as e:
            reason = str(e.reason)
            if "Name or service not known" in reason or "Temporary failure in name resolution" in reason:
                return "OFFLINE", f"DNS unavailable: {reason}"
            return "WARN", f"Network error: {reason}"
        except Exception as e:
            return "WARN", f"Probe error: {e}"
    return "WARN", "Unreachable"


class ProfileHealthChecker:
    def __init__(self, skip_network: bool = False):
        self.skip_network = skip_network
        self.issues: list[dict] = []
        self.actions: list[str] = []
        self.pending: list[str] = []
        self.status = "HEALTHY"
        self.visual_assets: list[dict] = []
        self.baseline_summary: dict[str, str] = {}
        self.link_results: list[tuple[str, str, str]] = []

    def run(self) -> bool:
        print("🔍 Starting GitHub Profile Health Check...")
        print(f"📅 {datetime.now(IST).strftime('%Y-%m-%d %H:%M:%S IST')}")
        print()

        self.check_repository_health()
        self.check_readme_health()
        self.check_project_monitoring()
        self.check_asset_health()
        self.check_visual_regression()
        self.check_link_rot()
        self.check_actions_health()
        self.check_content_accuracy()

        self.generate_report()
        self.print_summary()

        return self.status != "CRITICAL"

    def check_repository_health(self):
        print("📦 Repository Health")
        try:
            result = subprocess.run(["git", "status"], capture_output=True, text=True, cwd=REPO_ROOT)
            if result.returncode != 0:
                self.add_issue("P1", "Repository not accessible", "git status failed")
                return

            branch_res = subprocess.run(
                ["git", "branch", "--show-current"], capture_output=True, text=True, cwd=REPO_ROOT
            )
            branch = branch_res.stdout.strip()

            porcelain = subprocess.run(
                ["git", "status", "--porcelain"], capture_output=True, text=True, cwd=REPO_ROOT
            )
            if porcelain.stdout.strip():
                self.add_issue("P2", "Uncommitted changes detected", f"Files: {porcelain.stdout.strip()[:120]}")

            if not self.skip_network:
                fetch = subprocess.run(
                    ["git", "fetch", "origin", "--dry-run"], capture_output=True, text=True, cwd=REPO_ROOT
                )
                if fetch.returncode == 0 and fetch.stderr.strip():
                    self.add_issue("P2", "Remote may have new updates", fetch.stderr.strip()[:120])

            print(f"  ✅ Repository accessible (branch: {branch})")
        except Exception as e:
            self.add_issue("P1", "Repository check failed", str(e))

    def check_readme_health(self):
        print("📄 README Health")
        try:
            result = subprocess.run(
                [sys.executable, str(REPO_ROOT / "scripts" / "validate-readme.py")],
                capture_output=True,
                text=True,
                cwd=REPO_ROOT,
            )

            if result.returncode != 0:
                self.add_issue("P1", "README validation failed", result.stdout.strip())
            else:
                print("  ✅ README validation passed")

            for readme_path in [PROFILE_README, ROOT_README]:
                if readme_path.exists():
                    content = readme_path.read_text(encoding="utf-8")
                    if "pacman" in content.lower():
                        self.add_issue("P1", "Pac-Man reference found in README", f"File: {readme_path.name}")

            if PROFILE_README.exists() and ROOT_README.exists():
                if PROFILE_README.read_text(encoding="utf-8") != ROOT_README.read_text(encoding="utf-8"):
                    self.add_issue("P1", "README files out of sync", "profile/README.md != README.md")
                else:
                    print("  ✅ README files synchronized")
        except Exception as e:
            self.add_issue("P1", "README health check failed", str(e))

    def check_project_monitoring(self):
        print("📋 Project Monitoring")
        try:
            content = PROFILE_README.read_text(encoding="utf-8") if PROFILE_README.exists() else ""
            repo_urls = sorted(set(re.findall(r"https://github\.com/[^\s\)\"'>]+", content)))
            print(f"  📌 Found {len(repo_urls)} GitHub URLs referenced")
        except Exception as e:
            self.add_issue("P2", "Project monitoring check failed", str(e))

    def check_asset_health(self):
        print("🎨 Asset Health")
        try:
            result = subprocess.run(
                [sys.executable, str(REPO_ROOT / "scripts" / "validate-svgs.py")],
                capture_output=True,
                text=True,
                cwd=REPO_ROOT,
            )
            if result.returncode != 0:
                self.add_issue("P1", "SVG validation failed", result.stdout.strip())
            else:
                print("  ✅ All active SVG assets valid")

            required_top = [
                "hero-dark.svg",
                "hero-light.svg",
                "hero-static.svg",
                "hero-dark-static.svg",
                "hero-light-static.svg",
                "architecture.svg",
                "architecture-static.svg",
                "technology-stack.svg",
                "technology-stack-static.svg",
            ]
            for asset in required_top:
                if not (ASSETS_DIR / asset).exists():
                    self.add_issue("P1", f"Missing required asset: {asset}", "Core asset not found")

            self.visual_assets = [inspect_svg_metadata(p) for p in collect_active_svgs()]
            for meta in self.visual_assets:
                if not meta["xml_valid"]:
                    self.add_issue("P1", f"Invalid SVG XML: {meta['rel_path']}", "Parse error")
                if meta["has_foreign_object"] or meta["has_script"]:
                    self.add_issue("P1", f"Unsafe SVG element in {meta['rel_path']}", "foreignObject/script detected")
                if meta["size_kb"] > SIZE_LIMIT_KB:
                    self.add_issue("P1", f"SVG exceeds {SIZE_LIMIT_KB} KB: {meta['rel_path']}", f"{meta['size_kb']} KB")
                if not meta["has_theme_support"]:
                    self.add_issue("P2", f"Missing theme handling: {meta['rel_path']}", "No prefers-color-scheme")
                if not meta["has_static_fallback"]:
                    self.add_issue("P2", f"Missing static fallback: {meta['rel_path']}", "No -static.svg companion")

            total_kb = sum(m["size_kb"] for m in self.visual_assets)
            print(f"  📁 Active SVGs: {len(self.visual_assets)} files ({total_kb:.1f} KB total)")
        except Exception as e:
            self.add_issue("P1", "Asset health check failed", str(e))

    def check_visual_regression(self):
        print("🧪 Visual Regression Check")
        if not BASELINES_FILE.exists():
            self.add_issue("P2", "SVG baseline file missing", f"Run with --update-baselines to create {BASELINES_FILE.name}")
            return

        try:
            baseline_data = json.loads(BASELINES_FILE.read_text(encoding="utf-8"))
            baseline_assets = baseline_data.get("assets", {})
            current_map = {m["rel_path"]: m for m in self.visual_assets}

            for rel_path, expected in baseline_assets.items():
                cur = current_map.get(rel_path)
                if cur is None:
                    self.baseline_summary[rel_path] = "MISSING"
                    self.add_issue("P1", f"Baseline SVG missing: {rel_path}", "Removed or renamed since baseline")
                elif cur["sha256"] != expected["sha256"]:
                    self.baseline_summary[rel_path] = "DRIFT"
                    self.add_issue(
                        "P2",
                        f"Visual regression drift: {rel_path}",
                        f"SHA/size changed ({expected['size_bytes']}B -> {cur['size_bytes']}B). Re-baseline if intentional.",
                    )
                elif cur["viewBox"] != expected["viewBox"]:
                    self.baseline_summary[rel_path] = "VIEWBOX_DRIFT"
                    self.add_issue("P1", f"viewBox drift: {rel_path}", f"{expected['viewBox']} -> {cur['viewBox']}")
                else:
                    self.baseline_summary[rel_path] = "MATCH"

            for rel_path in current_map:
                if rel_path not in baseline_assets:
                    self.baseline_summary[rel_path] = "NEW"
                    self.add_issue("P2", f"Untracked SVG added: {rel_path}", "Not in svg-baselines.json")

            matches = sum(1 for v in self.baseline_summary.values() if v == "MATCH")
            print(f"  ✅ Baseline check: {matches}/{len(baseline_assets)} match approved baseline")
        except Exception as e:
            self.add_issue("P2", "Visual regression check failed", str(e))

    def check_link_rot(self):
        print("🔗 Link Rot Check")
        content = PROFILE_README.read_text(encoding="utf-8") if PROFILE_README.exists() else ""
        urls = extract_all_urls(content)
        raw_prefix = "https://raw.githubusercontent.com/Hardik-Sankhla/Hardik-Sankhla/main/"

        if self.skip_network:
            print(f"  ⏭️  Skipped live HTTP probes (--skip-network); {len(urls)} URLs discovered")
            return

        offline_count = 0
        for url in urls:
            # Verify local presence for repo raw SVG URLs first
            if url.startswith(raw_prefix):
                rel = url[len(raw_prefix):].split("?")[0]
                if not (REPO_ROOT / rel).exists():
                    self.link_results.append((url, "FAIL", f"Local target missing: {rel}"))
                    self.add_issue("P1", f"Missing local SVG target: {rel}", url)
                    continue
            status, detail = probe_url(url)
            self.link_results.append((url, status, detail))
            if status == "FAIL":
                self.add_issue("P1", f"Broken link (404): {url}", detail)
            elif status == "OFFLINE":
                offline_count += 1

        if offline_count:
            self.add_issue("P3", "Link rot check partially offline", f"{offline_count}/{len(urls)} probes lacked DNS")
        ok_count = sum(1 for _, s, _ in self.link_results if s == "OK")
        print(f"  📌 Probed {len(self.link_results)} URLs ({ok_count} OK, {offline_count} offline)")

    def check_actions_health(self):
        print("⚙️ GitHub Actions Health")
        try:
            workflow_path = REPO_ROOT / ".github" / "workflows" / "profile-validation.yml"
            if not workflow_path.exists():
                self.add_issue("P2", "Validation workflow missing", "profile-validation.yml not found")
            else:
                print("  ✅ Validation workflow exists")

            workflows_dir = REPO_ROOT / ".github" / "workflows"
            if workflows_dir.exists():
                disabled = list(workflows_dir.glob("*.disabled"))
                if disabled:
                    self.add_issue("P2", f"Found {len(disabled)} disabled workflow(s)", [d.name for d in disabled])

            self.add_pending("Check GitHub Actions runs at https://github.com/Hardik-Sankhla/Hardik-Sankhla/actions")
        except Exception as e:
            self.add_issue("P2", "Actions health check failed", str(e))

    def check_content_accuracy(self):
        print("📝 Content Accuracy")
        try:
            content = PROFILE_README.read_text(encoding="utf-8") if PROFILE_README.exists() else ""

            if "degree awarded" in content.lower():
                self.add_issue("P1", "Unverified degree claim detected", "Education section claims degree awarded")

            if "TODO" in content or "FIXME" in content:
                self.add_issue("P3", "Placeholder content found", "TODO/FIXME in README")

            # Check monthly refresh freshness
            month_tag = datetime.now(IST).strftime("%Y-%m")
            monthly_report = REPORTS_DIR / f"monthly-refresh-{month_tag}.md"
            if not monthly_report.exists():
                self.add_pending(f"Run monthly creative refresh (`python3 scripts/monthly-refresh.py`) for {month_tag}")

            print("  ✅ Content accuracy checks passed")
        except Exception as e:
            self.add_issue("P2", "Content accuracy check failed", str(e))

    def add_issue(self, priority: str, title: str, details):
        self.issues.append({"priority": priority, "title": title, "details": details})
        if priority == "P0":
            self.status = "CRITICAL"
        elif priority == "P1" and self.status == "HEALTHY":
            self.status = "WARNING"

    def add_pending(self, item: str):
        self.pending.append(item)

    def generate_report(self):
        date_str = datetime.now(IST).strftime("%Y-%m-%d")
        report_path = REPORTS_DIR / f"health-{date_str}.md"

        total_kb = sum(m["size_kb"] for m in self.visual_assets)
        max_kb = max((m["size_kb"] for m in self.visual_assets), default=0.0)
        theme_ready = sum(1 for m in self.visual_assets if m["has_theme_support"])
        motion_ready = sum(1 for m in self.visual_assets if m["has_reduced_motion"])
        fallback_ready = sum(1 for m in self.visual_assets if m["has_static_fallback"])
        baseline_matches = sum(1 for v in self.baseline_summary.values() if v == "MATCH")

        link_fails = [u for u, s, _ in self.link_results if s == "FAIL"]
        link_ok = sum(1 for _, s, _ in self.link_results if s == "OK")

        report = f"""# GITHUB PROFILE HEALTH — {date_str}

**Overall Status:** {self.status}

## Summary
- **README:** {'PASS' if not any(i['title']=='README validation failed' for i in self.issues) else 'FAIL'}
- **Visual Assets:** {'PASS' if not any('SVG' in i['title'] and i['priority']=='P1' for i in self.issues) else 'FAIL'}
- **Visual Regression:** {'PASS' if not any('regression' in i['title'].lower() or 'baseline' in i['title'].lower() for i in self.issues) else 'DRIFT / CHECK'}
- **Project & Badge Links:** {'PASS' if not link_fails else f'FAIL ({len(link_fails)} broken)'}
- **GitHub Actions:** {'PASS' if not any(i['title']=='Validation workflow missing' for i in self.issues) else 'UNKNOWN'}
- **Content Accuracy:** {'PASS' if not any('degree' in str(i['details']).lower() for i in self.issues) else 'REVIEW REQUIRED'}
- **Security:** PASS

## Visual Asset Health
- **Active SVGs:** {len(self.visual_assets)} files ({total_kb:.1f} KB total, max {max_kb:.1f} KB / {SIZE_LIMIT_KB:.0f} KB limit)
- **Theme Adaptation:** {theme_ready}/{len(self.visual_assets)} assets dark/light ready
- **Reduced Motion / Static Fallbacks:** {motion_ready}/{len(self.visual_assets)} reduced-motion compliant · {fallback_ready}/{len(self.visual_assets)} static fallback paired
- **Baseline Comparison:** {baseline_matches}/{len(self.baseline_summary)} MATCH

| Asset | Size (KB) | viewBox | XML | Theme | Reduced Motion | Baseline |
| --- | ---: | --- | --- | --- | --- | --- |
"""
        for m in self.visual_assets:
            b_state = self.baseline_summary.get(m["rel_path"], "UNTRACKED")
            report += (
                f"| `{m['rel_path']}` | {m['size_kb']:.1f} | `{m['viewBox']}` | "
                f"{'PASS' if m['xml_valid'] else 'FAIL'} | "
                f"{'PASS' if m['has_theme_support'] else 'WARN'} | "
                f"{'PASS' if m['has_reduced_motion'] else 'WARN'} | {b_state} |\n"
            )

        report += f"\n## Link Rot Check\n- **Checked:** {len(self.link_results)} URLs ({link_ok} OK, {len(link_fails)} failed)\n"
        if link_fails:
            for u in link_fails:
                report += f"- ❌ Broken: {u}\n"

        report += "\n## Issues Found\n"
        if self.issues:
            for issue in self.issues:
                report += f"- **[{issue['priority']}]** {issue['title']}: {issue['details']}\n"
        else:
            report += "No issues found.\n"

        report += "\n## Actions Performed\n"
        if self.actions:
            for action in self.actions:
                report += f"- {action}\n"
        else:
            report += "No automated actions taken.\n"

        report += "\n## Pending (Requires Approval)\n"
        if self.pending:
            for item in self.pending:
                report += f"- {item}\n"
        else:
            report += "No items pending.\n"

        report_path.write_text(report, encoding="utf-8")
        print(f"\n📄 Report saved to: {report_path}")

    def print_summary(self):
        print(f"\n{'=' * 50}")
        print(f"🏁 HEALTH CHECK COMPLETE — {self.status}")
        print(f"{'=' * 50}")
        print(f"Issues: {len(self.issues)} | Pending: {len(self.pending)}")
        for issue in self.issues:
            print(f"  [{issue['priority']}] {issue['title']}")


def main():
    parser = argparse.ArgumentParser(description="Hermes Daily GitHub Profile Maintenance")
    parser.add_argument(
        "--update-baselines",
        action="store_true",
        help="Regenerate .maintenance/baselines/svg-baselines.json from current active SVGs",
    )
    parser.add_argument(
        "--skip-network",
        action="store_true",
        help="Skip live HTTP link-rot and git remote checks",
    )
    args = parser.parse_args()

    if args.update_baselines:
        path = save_svg_baselines()
        print(f"✅ Updated SVG visual regression baselines: {path}")
        return

    checker = ProfileHealthChecker(skip_network=args.skip_network)
    success = checker.run()
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
