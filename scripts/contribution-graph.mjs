#!/usr/bin/env node
//
// scripts/contribution-graph.mjs
//
// Generates a GitHub-accurate contribution graph SVG from real contribution
// data fetched via the GitHub GraphQL API (free, no billing).
//
// Output:
//   output/pacman-contribution-graph.svg        (light theme)
//   output/pacman-contribution-graph-dark.svg   (dark theme)
//
// Colors match GitHub's own contribution graph:
//   #ebedf0 = 0, #9be9a8 = low, #40c463 = medium, #30a14e = high, #216e39 = max
//
// Runs entirely locally via cron — zero GitHub Actions, zero Vercel, zero billing.
//
import { spawnSync } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const REPO = "/home/hardik-sankhla/profile-repo";
const OUTPUT_DIR = process.argv[2] || join(REPO, "output");
const USERNAME = "Hardik-Sankhla";
const TODAY = new Date().toISOString().split("T")[0];

const COLORS = ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"];

const DARK = { bg: "#0d1117", text: "#c9d1d9" };
const LIGHT = { bg: "#ffffff", text: "#24292f" };

function fetchContributions() {
  const from = "2025-12-04";
  const to = TODAY;
  const query = `
    query {
      user(login: "Hardik-Sankhla") {
        contributionsCollection(
          from: "${from}T00:00:00Z"
          to: "${to}T23:59:59Z"
        ) {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `;

  const result = spawnSync("gh", [
    "api",
    "graphql",
    "-f",
    "query=" + query,
  ], {
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });

  if (result.error) {
    throw new Error("spawnSync failed: " + result.error.message);
  }
  if (result.status !== 0) {
    throw new Error("gh api graphql failed: " + (result.stderr || ""));
  }

  const data = JSON.parse(result.stdout);
  if (data.errors) {
    throw new Error("GraphQL error: " + JSON.stringify(data.errors));
  }

  const weeks = data.data.user.contributionsCollection.contributionCalendar.weeks;
  const days = [];
  for (const week of weeks) {
    for (const day of week.contributionDays) {
      days.push({ date: day.date, count: day.contributionCount, color: day.color });
    }
  }
  return days;
}

function colorFor(count, isDark) {
  if (count === 0) return isDark ? "#161b22" : "#ebedf0";
  if (count <= 3) return isDark ? "#30363d" : "#9be9a8";
  if (count <= 10) return "#3fb950";
  if (count <= 25) return "#2ea043";
  return "#216e39";
}

function buildSvg(days, theme) {
  const { bg, text } = theme;
  const isDark = bg === "#0d1117";
  const cell = 10;
  const gap = 2;
  const cols = 7;

  // Find first Sunday offset
  const firstDate = new Date(days[0].date);
  const offsetDays = firstDate.getDay(); // 0 = Sunday

  const rows = Math.ceil((offsetDays + days.length) / cols);
  const width = cols * (cell + gap) + 60;
  const height = rows * (cell + gap) + 50;

  let s = '<svg width="' + width + '" height="' + height + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contribution graph for ' + USERNAME + '">';
  s += '<rect width="100%" height="100%" fill="' + bg + '" />';

  // Month labels
  let lastMonth = null;
  days.forEach(function (d, i) {
    var m = d.date.substring(0, 7);
    if (m !== lastMonth) {
      var x = 30 + (offsetDays + i) * (cell + gap);
      s += '<text x="' + x + '" y="18" fill="' + text + '" font-size="10" font-family="system-ui, -apple-system, sans-serif" text-anchor="middle">' + m.substring(5, 7) + '</text>';
      lastMonth = m;
    }
  });

  // Day-of-week labels
  var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  dayNames.forEach(function (dn, di) {
    var y = 30 + di * (cell + gap) + cell / 2;
    s += '<text x="12" y="' + y + '" fill="' + text + '" font-size="10" font-family="system-ui, -apple-system, sans-serif" text-anchor="end">' + dn + '</text>';
  });

  // Contribution cells
  days.forEach(function (d, i) {
    var col = (offsetDays + i) % cols;
    var row = Math.floor((offsetDays + i) / cols);
    var x = 30 + col * (cell + gap);
    var y = 30 + row * (cell + gap);
    var fill = colorFor(d.count, isDark);
    s += '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" fill="' + fill + '" rx="2" ry="2" />';
    s += '<title>' + d.date + ': ' + d.count + ' contribution' + (d.count !== 1 ? 's' : '') + '</title>';
  });

  var total = 0;
  days.forEach(function (d) { total += d.count; });

  s += '<text x="30" y="' + (height - 8) + '" fill="' + text + '" font-size="11" font-family="system-ui, -apple-system, sans-serif">' + total + ' contributions in the last year</text>';
  s += '<text x="30" y="' + (height - 24) + '" fill="' + text + '" font-size="10" font-family="system-ui, -apple-system, sans-serif" fill-opacity="0.6">Generated ' + TODAY + ' from real GitHub data</text>';
  s += '</svg>';
  return s;
}

async function main() {
  mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log("Fetching real contribution data from GitHub GraphQL API...");
  var days = fetchContributions();
  var total = 0;
  days.forEach(function (d) { total += d.count; });
  console.log("Fetched " + days.length + " days, total contributions: " + total);

  var light = buildSvg(days, LIGHT);
  var dark = buildSvg(days, DARK);

  writeFileSync(join(OUTPUT_DIR, "pacman-contribution-graph.svg"), light);
  writeFileSync(join(OUTPUT_DIR, "pacman-contribution-graph-dark.svg"), dark);

  console.log("Wrote: output/pacman-contribution-graph.svg");
  console.log("Wrote: output/pacman-contribution-graph-dark.svg");
}

main().catch(function (err) {
  console.error("ERROR:", err.message);
  process.exit(1);
});
