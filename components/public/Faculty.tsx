import SectionHeader from "./SectionHeader";
import FacultyCard from "./FacultyCard";
import type { SiteSettings } from "@/lib/site-settings";

type Teacher = {
  id: string;
  name: string;
  title: string;
  track: string;
  subjects: string[];
  experience: string;
  credential: string;
  photoUrl: string | null;
};

export default function Faculty({ teachers, settings }: { teachers: Teacher[]; settings: SiteSettings }) {
  return (
    <section id="faculty" className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
      <div className="container-app">
        <SectionHeader
          eyebrow={settings.facultyEyebrow}
          title={settings.facultyTitle}
          description={settings.facultyDescription}
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {teachers.map((t) => (
            <FacultyCard key={t.id} teacher={t} />
          ))}
        </div>
      </div>
    </section>
  );
}