"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";
import CourseCard from "./CourseCard";
import type { SiteSettings } from "@/lib/site-settings";

type Course = {
  id: string;
  name: string;
  track: string;
  description: string;
  duration: string;
  mode: string;
  price: number;
  rating: number;
  badge: string | null;
};

export default function Courses({ courses, settings }: { courses: Course[]; settings: SiteSettings }) {
  const [filter, setFilter] = useState<string>("All");

  const filters = ["All", ...Array.from(new Set(courses.map((c) => c.track)))];
  const filtered = filter === "All" ? courses : courses.filter((c) => c.track === filter);

  return (
    <section id="courses" className="py-16 md:py-20">
      <div className="container-app">
        <SectionHeader
          eyebrow={settings.coursesEyebrow}
          title={settings.coursesTitle}
          description={settings.coursesDescription}
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"}`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {filtered.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </div>
    </section>
  );
}