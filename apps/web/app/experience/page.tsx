import type { Metadata } from "next";
import ExperienceClient from "../../components/ExperienceClient";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import profileJson from "../../generated/profile.json";
import projectsJson from "../../generated/projects.json";
import { getCareerStatistics } from "../../lib/engineering";
import { getGitHubTelemetry } from "../../lib/github";
import type { ProfileData, ProjectSummary } from "../../lib/types";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Engineering chronicle featuring overlap-merged career duration, live project clocks, GitHub activity telemetry, and verified timeline records.",
  keywords: [
    "Hardik Sankhla experience",
    "AI Systems Engineer",
    "GitHub telemetry",
    "engineering chronicle",
    "MLOps",
  ],
};

const profile = profileJson as ProfileData;
const projects = projectsJson.projects as ProjectSummary[];

export default async function ExperiencePage() {
  const career = getCareerStatistics(profile.experience, projects);
  const telemetry = await getGitHubTelemetry();

  return (
    <>
      <Navbar />
      <main>
        <ExperienceClient
          career={career}
          experience={profile.experience}
          initialTelemetry={telemetry}
        />
      </main>
      <Footer />
    </>
  );
}
