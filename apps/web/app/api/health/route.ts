import { NextResponse } from "next/server";
import { PROFILE_DATA, PROJECT_SUMMARIES } from "../../../data/portfolio";
import { getCareerStatistics } from "../../../lib/engineering";

export async function GET() {
  const career = getCareerStatistics(PROFILE_DATA.experience, PROJECT_SUMMARIES);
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
        systems: PROJECT_SUMMARIES.length,
        experienceRoles: PROFILE_DATA.experience.length,
        certifications: PROFILE_DATA.certifications.length,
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
