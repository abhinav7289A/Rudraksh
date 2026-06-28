import Topbar from "@/components/admin/Topbar";
import StatStrip from "@/components/admin/StatStrip";
import { AddCourseButton, CourseRowActions } from "@/components/admin/CourseTableActions";
import { getCourses, getCounts } from "@/lib/data";
import { formatINR } from "@/lib/format";
import { trackColor } from "@/lib/tracks";

export default async function AdminCoursesPage() {
  const [courses, counts] = await Promise.all([getCourses(), getCounts()]);

  return (
    <>
      <Topbar
        title="Manage Courses"
        meta={`${counts.courses} records · changes reflect on the public site`}
        action={<AddCourseButton />}
      />
      <div className="p-6 space-y-6">
        <StatStrip counts={counts} active="courses" />

        <div className="bg-white rounded-2xl ring-1 ring-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Course</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Track</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Duration</th>
                  <th className="text-right px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Price</th>
                  <th className="text-right px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-slate-400 text-sm">
                      No records yet — add your first one.
                    </td>
                  </tr>
                )}
                {courses.map((c) => {
                  const color = trackColor(c.track);
                  return (
                    <tr key={c.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition">
                      <td className="px-5 py-4">
                        <div className="font-semibold text-slate-900">{c.name}</div>
                        {c.badge && (
                          <div
                            className="mt-0.5 inline-block text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded"
                            style={{ background: "var(--accent-10)", color: "var(--accent-d)" }}
                          >
                            {c.badge}
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold"
                          style={{ background: `color-mix(in srgb, ${color} 12%, transparent)`, color }}
                        >
                          {c.track}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{c.duration}</td>
                      <td className="px-5 py-4 text-right font-semibold text-slate-900">{formatINR(c.price)}</td>
                      <td className="px-5 py-4 text-right">
                        <CourseRowActions course={c} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}