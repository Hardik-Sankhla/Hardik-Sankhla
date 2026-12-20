import { NextResponse } from "next/server";
import profileJson from "../../../generated/profile.json";
import projectsJson from "../../../generated/projects.json";
import { getCareerStatistics } from "../../../lib/engineering";
import type { ProfileData, ProjectSummary } from "../../../lib/types";

const profile = profileJson as ProfileData;
const projects = projectsJson.projects as ProjectSummary[];

export async function GET() {
  const career = getCareerStatistics(profile.experience, projects);
  const contactConfigured = Boolean(
    process.env.RESEND_API_KEY ||
      process.env.CONTACT_WEBHOOK_URL ||
      process.env.WEB3FORMS_ACCESS_KEY
  );

  return NextResponse.json(
    {
      status: "ok",
      service: "hardik-portfolio-web",
      timestamp: new Date().toISOString(),
      canonical: {
        projects: projects.length,
        experienceRoles: profile.experience.length,
        certifications: profile.certifications.length,
        skillGroups: profile.skillGroups.length,
      },
      integrations: {
        githubTokenConfigured: Boolean(process.env.GITHUB_TOKEN),
        contactDeliveryConfigured: contactConfigured,
        bookingConfigured: Boolean(process.env.NEXT_PUBLIC_BOOKING_URL),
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
