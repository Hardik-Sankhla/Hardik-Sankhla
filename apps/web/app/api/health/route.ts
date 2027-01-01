import { NextResponse } from "next/server";
import { PROFILE_DATA, PROJECT_SUMMARIES } from "../../../data/portfolio";
import { getCareerStatistics } from "../../../lib/engineering";

export async function GET() {
  const career = getCareerStatistics(PROFILE_DATA.experience, PROJECT_SUMMARIES);

  return NextResponse.json(
    {
      status: "ok",
      service: "hardik-portfolio-web",
      timestamp: new Date().toISOString(),
      canonical: {
        systems: PROJECT_SUMMARIES.length,
        curatedRepositories: PROFILE_DATA.featuredRepositories.length,
        experienceRoles: PROFILE_DATA.experience.length,
        certifications: PROFILE_DATA.certifications.length,
      },
      careerSummary: {
        displayLabel: career.displayLabel,
        displayValue: career.displayValue,
      },
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
