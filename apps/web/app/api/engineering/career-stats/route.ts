import { NextResponse } from "next/server";
import { PROFILE_DATA, PROJECT_SUMMARIES } from "../../../../data/portfolio";
import { getCareerStatistics } from "../../../../lib/engineering";

export async function GET() {
  const career = getCareerStatistics(PROFILE_DATA.experience, PROJECT_SUMMARIES);
  return NextResponse.json(
    {
      success: true,
      data: career,
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
