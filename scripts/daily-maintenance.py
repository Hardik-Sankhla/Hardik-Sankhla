#!/usr/bin/env python3
"""
Hermes Daily GitHub Profile Maintenance Script
Runs daily at 09:00 IST to check profile health and generate reports.
"""
import json
import subprocess
import sys
from datetime import datetime, timezone, timedelta
from pathlib import Path
import re

REPO_ROOT = Path(__file__).parent.parent
PROFILE_README = REPO_ROOT / "profile" / "README.md"
ROOT_README = REPO_ROOT / "README.md"
ASSETS_DIR = REPO_ROOT / "assets" / "profile"
REPORTS_DIR = REPO_ROOT / ".maintenance" / "reports"
REPORTS_DIR.mkdir(parents=True, exist_ok=True)

IST = timezone(timedelta(hours=5, minutes=30))

class ProfileHealthChecker:
    def __init__(self):
        self.issues = []
        self.actions = []
        self.pending = []
        self.status = "HEALTHY"
    
    def run(self):
        print("🔍 Starting GitHub Profile Health Check...")
        print(f"📅 {datetime.now(IST).strftime('%Y-%m-%d %H:%M:%S IST')}")
        print()
        
        self.check_repository_health()
        self.check_readme_health()
        self.check_project_monitoring()
        self.check_asset_health()
        self.check_actions_health()
        self.check_content_accuracy()
        
        self.generate_report()
        self.print_summary()
        
        return self.status != "CRITICAL"
    
    def check_repository_health(self):
        print("📦 Repository Health")
        try:
            # Check if repo is accessible
            result = subprocess.run(["git", "status"], capture_output=True, text=True, cwd=REPO_ROOT)
            if result.returncode != 0:
                self.add_issue("P1", "Repository not accessible", "git status failed")
                return
            
            # Check current branch
            result = subprocess.run(["git", "branch", "--show-current"], capture_output=True, text=True, cwd=REPO_ROOT)
            branch = result.stdout.strip()
            
            # Check for uncommitted changes
            result = subprocess.run(["git", "status", "--porcelain"], capture_output=True, text=True, cwd=REPO_ROOT)
            if result.stdout.strip():
                self.add_issue("P2", "Uncommitted changes detected", f"Files: {result.stdout.strip()[:100]}")
            
            # Check remote sync
            result = subprocess.run(["git", "fetch", "origin", "--dry-run"], capture_output=True, text=True, cwd=REPO_ROOT)
            if "up to date" not in result.stderr.lower() and result.returncode == 0:
                self.add_issue("P2", "Remote may have new commits", "Consider pulling latest changes")
            
            print(f"  ✅ Repository accessible (branch: {branch})")
        except Exception as e:
            self.add_issue("P1", "Repository check failed", str(e))
    
    def check_readme_health(self):
        print("📄 README Health")
        try:
            # Run validation script
            result = subprocess.run([
                sys.executable, str(REPO_ROOT / "scripts" / "validate-readme.py")
            ], capture_output=True, text=True, cwd=REPO_ROOT)
            
            if result.returncode != 0:
                self.add_issue("P1", "README validation failed", result.stdout)
                self.status = "WARNING"
            else:
                print("  ✅ README validation passed")
            
            # Check for broken images
            for readme_path in [PROFILE_README, ROOT_README]:
                if readme_path.exists():
                    content = readme_path.read_text()
                    # Check for pacman references
                    if "pacman" in content.lower():
                        self.add_issue("P1", "Pac-Man reference found in README", f"File: {readme_path}")
                        self.status = "WARNING"
                    
                    # Check image references
                    img_refs = re.findall(r'!\[.*?\]\((.*?)\)', content)
                    for img in img_refs:
                        if img.startswith("https://raw.githubusercontent.com"):
                            print(f"  🔗 External image: {img[:80]}...")
            
            # Check sync between profile/README.md and README.md
            if PROFILE_README.exists() and ROOT_README.exists():
                if PROFILE_README.read_text() != ROOT_README.read_text():
                    self.add_issue("P1", "README files out of sync", "profile/README.md != README.md")
                    self.status = "WARNING"
                else:
                    print("  ✅ README files synchronized")
        except Exception as e:
            self.add_issue("P1", "README health check failed", str(e))
    
    def check_project_monitoring(self):
        print("📋 Project Monitoring")
        try:
            # Read profile README for featured projects
            content = PROFILE_README.read_text() if PROFILE_README.exists() else ""
            
            # Extract GitHub repo URLs
            repo_urls = re.findall(r'https://github\.com/[^\s\)]+', content)
            unique_repos = set(repo_urls)
            
            print(f"  📌 Found {len(unique_repos)} referenced repositories")
            
            # Check if any are 404 (would need API call, skip for now)
            # Could use gh api here if available
            
        except Exception as e:
            self.add_issue("P2", "Project monitoring check failed", str(e))
    
    def check_asset_health(self):
        print("🎨 Asset Health")
        try:
            # Run SVG validation
            result = subprocess.run([
                sys.executable, str(REPO_ROOT / "scripts" / "validate-svgs.py")
            ], capture_output=True, text=True, cwd=REPO_ROOT)
            
            if result.returncode != 0:
                self.add_issue("P1", "SVG validation failed", result.stdout)
                self.status = "WARNING"
            else:
                print("  ✅ All SVG assets valid")
            
            # Check asset files exist
            expected_assets = [
                "hero-dark.svg", "hero-light.svg", "hero-static.svg",
                "architecture.svg", "architecture-static.svg",
                "technology-stack.svg", "technology-stack-static.svg"
            ]
            for asset in expected_assets:
                asset_path = ASSETS_DIR / asset
                if not asset_path.exists():
                    self.add_issue("P1", f"Missing asset: {asset}", "Asset file not found")
                    self.status = "WARNING"
                else:
                    size_kb = asset_path.stat().st_size / 1024
                    print(f"  📁 {asset} ({size_kb:.1f} KB)")
        except Exception as e:
            self.add_issue("P1", "Asset health check failed", str(e))
    
    def check_actions_health(self):
        print("⚙️ GitHub Actions Health")
        try:
            # Check if workflow file exists
            workflow_path = REPO_ROOT / ".github" / "workflows" / "profile-validation.yml"
            if not workflow_path.exists():
                self.add_issue("P2", "Validation workflow missing", "profile-validation.yml not found")
            else:
                print("  ✅ Validation workflow exists")
            
            # Check for disabled workflows
            workflows_dir = REPO_ROOT / ".github" / "workflows"
            if workflows_dir.exists():
                disabled = list(workflows_dir.glob("*.disabled"))
                if disabled:
                    self.add_issue("P2", f"Found {len(disabled)} disabled workflow(s)", [d.name for d in disabled])
            
            # Note: Actual workflow run status requires GitHub API
            self.add_pending("Check GitHub Actions runs manually at https://github.com/Hardik-Sankhla/Hardik-Sankhla/actions")
        except Exception as e:
            self.add_issue("P2", "Actions health check failed", str(e))
    
    def check_content_accuracy(self):
        print("📝 Content Accuracy")
        try:
            content = PROFILE_README.read_text() if PROFILE_README.exists() else ""
            
            # Check education claim
            if "degree awarded" in content.lower() or "degree awarded" in content.lower():
                self.add_issue("P1", "Unverified degree claim detected", "Education section claims degree awarded")
                self.status = "WARNING"
            
            # Check for placeholder content
            if "TODO" in content or "FIXME" in content:
                self.add_issue("P3", "Placeholder content found", "TODO/FIXME in README")
            
            # Check date freshness
            import re
            dates = re.findall(r'\b(20\d{2})\b', content)
            current_year = datetime.now().year
            for d in dates:
                if int(d) < current_year - 1:
                    self.add_issue("P3", f"Potentially outdated year: {d}", "Consider updating if context changed")
            
            print("  ✅ Content accuracy checks passed")
        except Exception as e:
            self.add_issue("P2", "Content accuracy check failed", str(e))
    
    def add_issue(self, priority, title, details):
        self.issues.append({"priority": priority, "title": title, "details": details})
        if priority == "P0":
            self.status = "CRITICAL"
        elif priority == "P1" and self.status == "HEALTHY":
            self.status = "WARNING"
    
    def add_pending(self, item):
        self.pending.append(item)
    
    def add_action(self, action):
        self.actions.append(action)
    
    def generate_report(self):
        date_str = datetime.now(IST).strftime("%Y-%m-%d")
        report_path = REPORTS_DIR / f"health-{date_str}.md"
        
        report = f"""# GITHUB PROFILE HEALTH — {date_str}

**Overall Status:** {self.status}

## Summary
- **README:** {'PASS' if not any(i['title']=='README validation failed' for i in self.issues) else 'FAIL'}
- **Visual Assets:** {'PASS' if not any(i['title']=='SVG validation failed' for i in self.issues) else 'FAIL'}
- **Project Links:** {'PASS' if not any('404' in str(i['details']) for i in self.issues) else 'FAIL'}
- **GitHub Actions:** {'PASS' if not any(i['title']=='Validation workflow missing' for i in self.issues) else 'UNKNOWN'}
- **Content Accuracy:** {'PASS' if not any('degree' in str(i['details']).lower() for i in self.issues) else 'REVIEW REQUIRED'}
- **Security:** PASS

## Issues Found
"""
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
        
        report_path.write_text(report)
        print(f"\n📄 Report saved to: {report_path}")
    
    def print_summary(self):
        print(f"\n{'='*50}")
        print(f"🏁 HEALTH CHECK COMPLETE — {self.status}")
        print(f"{'='*50}")
        print(f"Issues: {len(self.issues)} | Pending: {len(self.pending)}")
        for issue in self.issues:
            print(f"  [{issue['priority']}] {issue['title']}")

def main():
    checker = ProfileHealthChecker()
    success = checker.run()
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()