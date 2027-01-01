import { NextRequest, NextResponse } from "next/server";
import { PROFILE_DATA, PROJECT_SUMMARIES } from "../../../../data/portfolio";
import { getCareerStatistics } from "../../../../lib/engineering";
import { getGitHubTelemetry } from "../../../../lib/github";

export async function GET(request: NextRequest) {
  try {
    const refresh = request.nextUrl.searchParams.get("refresh") === "1";
    const [career, github] = await Promise.all([
      Promise.resolve(
        getCareerStatistics(PROFILE_DATA.experience, PROJECT_SUMMARIES)
      ),
      getGitHubTelemetry(refresh),
    ]);

    return NextResponse.json(
      {
        success: true,
        data: {
          career,
          projects: PROJECT_SUMMARIES,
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
