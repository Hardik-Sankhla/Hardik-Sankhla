import { NextResponse } from "next/server";
import profileJson from "../../../../generated/profile.json";
import projectsJson from "../../../../generated/projects.json";
import { getCareerStatistics } from "../../../../lib/engineering";
import type { ProfileData, ProjectSummary } from "../../../../lib/types";

const profile = profileJson as ProfileData;
const projects = projectsJson.projects as ProjectSummary[];

export async function GET() {
  const career = getCareerStatistics(profile.experience, projects);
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
