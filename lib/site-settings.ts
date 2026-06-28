import { cache } from "react";
import { prisma } from "./prisma";
import type { SiteSettings } from "@prisma/client";

export type { SiteSettings };

const SINGLETON_ID = "singleton";

const DEFAULTS: Omit<SiteSettings, "updatedAt"> = {
  id: SINGLETON_ID,
  brandPrimary: "Apex",
  brandAccent: "Academy",
  logoLetter: "A",
  heroPill: "Admissions open · 2026 batches",
  heroHeadline1: "Toppers aren't born.",
  heroHeadline2: "They're coached.",
  heroDescription:
    "From band scores to AIRs — Apex Academy pairs rigorous IELTS, JEE-NEET and UPSC programs with mentors who've cleared them.",
  stat1Value: "27,000+",
  stat1Label: "Students mentored",
  stat2Value: "94%",
  stat2Label: "Selection rate",
  stat3Value: "180+",
  stat3Label: "Expert faculty",
  stat4Value: "12 yrs",
  stat4Label: "Of results",
  coursesEyebrow: "Programs",
  coursesTitle: "Courses built around exams, not chapters",
  coursesDescription:
    "Every program is reverse-engineered from the latest exam pattern — with mock tests, doubt-clearing and mentor reviews baked in.",
  facultyEyebrow: "Faculty",
  facultyTitle: "Learn from people who've cleared the exam",
  facultyDescription:
    "Ex-examiners, IIT & AIIMS alumni, and rank-holders who teach the way the exam actually tests you.",
  locationsEyebrow: "Locations",
  locationsTitle: "Three campuses. One standard of excellence.",
  locationsDescription:
    "Walk into any branch for a counselling session, or join the same classes live online.",
  footerDescription:
    "From band scores to AIRs — coaching that's reverse-engineered from how exams actually test.",
  contactEmail: "hello@apexacademy.in",
  contactPhone: "+91 98100 11223",
  contactAddress: "Connaught Place, New Delhi",
};

// React.cache memoizes per-request, so layout + page only hit the DB once.
export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: SINGLETON_ID },
  });
  return settings ?? { ...DEFAULTS, updatedAt: new Date() };
});