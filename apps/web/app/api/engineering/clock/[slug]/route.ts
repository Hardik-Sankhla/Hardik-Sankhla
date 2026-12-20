import { NextRequest, NextResponse } from "next/server";
import { calculateElapsedClock } from "../../../../../lib/engineering";
import { getGitHubTelemetry } from "../../../../../lib/github";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  const { slug } = await context.params;
  const telemetry = await getGitHubTelemetry();

  const repo = telemetry.repositories.find(
    (item) => item.name.toLowerCase() === slug.toLowerCase()
  );

  if (!repo) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "NOT_FOUND",
          message: "Repository or project clock not found.",
        },
      },
      { status: 404 }
    );
  }

  const elapsed = calculateElapsedClock(repo.createdAt);
  const recentCommits = telemetry.recentCommits.filter(
    (commit) => commit.repo.toLowerCase() === repo.name.toLowerCase()
  );

  return NextResponse.json({
    success: true,
    data: {
      repo,
      elapsed,
      recentCommits,
    },
    timestamp: new Date().toISOString(),
  });
}
