import type { Metadata } from "next";
import ExperienceDashboard from "../../components/ExperienceDashboard";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { PROFILE_DATA, PROJECT_SUMMARIES } from "../../data/portfolio";
import { getCareerStatistics } from "../../lib/engineering";
import { getGitHubTelemetry } from "../../lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Verified Gyan Netra engineering experience, foundational internships, and live GitHub telemetry.",
};

export default async function ExperiencePage() {
  const career = getCareerStatistics(
    PROFILE_DATA.experience,
    PROJECT_SUMMARIES
  );
  const telemetry = await getGitHubTelemetry();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <ExperienceDashboard
          career={career}
          experience={PROFILE_DATA.experience}
          initialTelemetry={telemetry}
        />
      </main>
      <Footer />
    </>
  );
}
