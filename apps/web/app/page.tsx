import type { Metadata } from "next";
import Contact from "../components/Contact";
import ExperienceSection from "../components/ExperienceSection";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import NotesEducationSection from "../components/NotesEducationSection";
import SystemsSection from "../components/SystemsSection";
import {
  FEATURED_SYSTEMS,
  PROFILE_DATA,
  PROJECT_SUMMARIES,
} from "../data/portfolio";
import { getCareerStatistics } from "../lib/engineering";
import { getGitHubTelemetry } from "../lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute: "Hardik Sankhla | AI Systems & ML Infrastructure Engineer",
  },
  description:
    "Hardik Sankhla — Building reliable AI infrastructure, evaluation harnesses, isolated sandboxes, and async backend systems.",
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage() {
  const career = getCareerStatistics(
    PROFILE_DATA.experience,
    PROJECT_SUMMARIES
  );
  const telemetry = await getGitHubTelemetry();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero
          experienceCompact={career.displayCompact}
          experienceLabel={career.displayLabel}
          systemsCount={FEATURED_SYSTEMS.length}
          curatedReposCount={telemetry.publicReposCount}
          certificationsCount={PROFILE_DATA.certifications.length}
        />
        <SystemsSection />
        <ExperienceSection />
        <NotesEducationSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
