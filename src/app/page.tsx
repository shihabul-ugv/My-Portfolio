"use client";

import { useEffect, useState } from "react";
import {
  getInitialProjects,
  getInitialProfile,
  getInitialSkills,
  getInitialExperiences,
  getInitialAcademics,
} from "@/lib/initial-data";
import { EditorialHero } from "@/components/EditorialHero";
import { AboutSection } from "@/components/editorial/AboutSection";
import { WorkSection } from "@/components/editorial/WorkSection";
import { ServicesSection } from "@/components/editorial/ServicesSection";
import { ProcessSection } from "@/components/editorial/ProcessSection";
import { PurposeSection } from "@/components/editorial/PurposeSection";
import { UiShowcaseAndExperienceSection } from "@/components/editorial/UiShowcaseAndExperienceSection";
import { StudioMonitorShowcase } from "@/components/editorial/StudioMonitorShowcase";
import { FooterCta } from "@/components/editorial/FooterCta";

export default function Home() {
  const [projects, setProjects] = useState<any[]>(() => {
    return getInitialProjects()
      .filter(
        (p) =>
          p.published &&
          p.slug !== "smartpark-ai-parking-management" &&
          p.slug !== "lovekonnection-dating-app"
      )
      .slice(0, 6);
  });
  const [profile, setProfile] = useState<any>(() => getInitialProfile() || {});
  const [skills, setSkills] = useState<any[]>(() => getInitialSkills());
  const [experiences, setExperiences] = useState<any[]>(() =>
    getInitialExperiences()
  );
  const [academics, setAcademics] = useState<any[]>(() =>
    getInitialAcademics()
  );

  useEffect(() => {
    const timestamp = Date.now();
    fetch(`/api/projects?published=true&summary=1&t=${timestamp}`, {
      cache: "no-store",
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const initial = getInitialProjects().filter(
            (p) =>
              p.published &&
              p.slug !== "smartpark-ai-parking-management" &&
              p.slug !== "lovekonnection-dating-app"
          );
          const dbSlugs = new Set(data.map((p: any) => p.slug));
          const missingInitial = initial.filter((p) => !dbSlugs.has(p.slug));
          const merged = [...missingInitial, ...data]
            .filter(
              (p) =>
                p.slug !== "smartpark-ai-parking-management" &&
                p.slug !== "lovekonnection-dating-app"
            )
            .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0));
          setProjects(merged.slice(0, 6));
        }
      })
      .catch(console.error);

    fetch(`/api/profile?t=${timestamp}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data === "object" && !("error" in data)) {
          setProfile(data);
        }
      })
      .catch(console.error);

    fetch(`/api/skills?t=${timestamp}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setSkills(data);
        }
      })
      .catch(console.error);

    fetch(`/api/experience?t=${timestamp}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setExperiences(data);
        }
      })
      .catch(console.error);

    fetch(`/api/academic?t=${timestamp}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setAcademics(data);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <main className="flex-1 relative bg-[#050505] text-white">
      <EditorialHero profile={profile} projects={projects} />
      <AboutSection profile={profile} />
      <WorkSection projects={projects} />
      <ServicesSection />
      <ProcessSection />
      <PurposeSection />
      <UiShowcaseAndExperienceSection
        experiences={experiences}
        academics={academics}
        skills={skills}
      />
      <StudioMonitorShowcase />
      <FooterCta profile={profile} />
    </main>
  );
}
