import { NextRequest, NextResponse } from "next/server";
import profileJson from "../../../../generated/profile.json";
import projectsJson from "../../../../generated/projects.json";
import { getCareerStatistics } from "../../../../lib/engineering";
import { getGitHubTelemetry } from "../../../../lib/github";
import type { ProfileData, ProjectSummary } from "../../../../lib/types";

const profile = profileJson as ProfileData;
const projects = projectsJson.projects as ProjectSummary[];

export async function GET(request: NextRequest) {
  try {
    const refresh = request.nextUrl.searchParams.get("refresh") === "1";
    const [career, github] = await Promise.all([
      Promise.resolve(getCareerStatistics(profile.experience, projects)),
      getGitHubTelemetry(refresh),
    ]);

    return NextResponse.json(
      {
        success: true,
        data: {
          career,
          projects,
          github,
        },
        timestamp: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": refresh
            ? "no-store"
            : "public, s-maxage=900, stale-while-revalidate=3600",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "INTERNAL",
          message: "Failed to load engineering dashboard telemetry.",
        },
      },
      { status: 500 }
    );
  }
}
