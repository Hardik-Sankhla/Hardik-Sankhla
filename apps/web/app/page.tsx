import type { Metadata } from "next";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ProjectsGrid from "../components/ProjectsGrid";
import Systems from "../components/Systems";
import Terminal from "../components/Terminal";
import profileJson from "../generated/profile.json";
import projectsData from "../generated/projects.json";
import { getCareerStatistics } from "../lib/engineering";
import { getGitHubTelemetry } from "../lib/github";
import type { ProfileData, ProjectSummary } from "../lib/types";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Home",
  description:
    "AI systems engineering portfolio homepage featuring production case studies, architecture thinking, and live GitHub engineering telemetry.",
  keywords: ["AI systems", "machine learning engineer", "portfolio", "case studies", "data science"],
};

const profile = profileJson as ProfileData;

export default async function HomePage() {
  const allProjects = projectsData.projects as ProjectSummary[];
  const featuredProjects = allProjects.slice(0, 4);
  const career = getCareerStatistics(profile.experience, allProjects);
  const telemetry = await getGitHubTelemetry();

  return (
    <>
      <Navbar />
      <Hero
        experienceCompact={career.displayCompact}
        experienceLabel={career.displayLabel}
        systemsCount={career.systemsCount}
        publicReposCount={telemetry.publicReposCount}
      />
      <div className="divider" />
      <About />
      <div className="divider" />
      <Systems />
      <div className="divider" />
      <ProjectsGrid projects={featuredProjects} />
      <div className="divider" />
      <Terminal />
      <div className="divider" />
      <Contact />
      <Footer />
    </>
  );
}
