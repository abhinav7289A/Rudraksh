import Hero from "@/components/public/Hero";
import Courses from "@/components/public/Courses";
import Faculty from "@/components/public/Faculty";
import Locations from "@/components/public/Locations";
import { getCourses, getTeachers, getLocations } from "@/lib/data";
import { getSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [courses, teachers, locations, settings] = await Promise.all([
    getCourses(),
    getTeachers(),
    getLocations(),
    getSiteSettings(),
  ]);

  return (
    <>
      <Hero settings={settings} />
      <Courses courses={courses} settings={settings} />
      <Faculty teachers={teachers} settings={settings} />
      <Locations locations={locations} settings={settings} />
    </>
  );
}