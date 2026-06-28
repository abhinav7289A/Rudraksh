import Topbar from "@/components/admin/Topbar";
import StatStrip from "@/components/admin/StatStrip";
import { AddTeacherButton, TeacherRowActions } from "@/components/admin/TeacherTableActions";
import { getTeachers, getCounts } from "@/lib/data";
import { trackColor } from "@/lib/tracks";

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

export default async function AdminTeachersPage() {
  const [teachers, counts] = await Promise.all([getTeachers(), getCounts()]);

  return (
    <>
      <Topbar
        title="Manage Teachers"
        meta={`${counts.teachers} records · changes reflect on the public site`}
        action={<AddTeacherButton />}
      />
      <div className="p-6 space-y-6">
        <StatStrip counts={counts} active="teachers" />

        <div className="bg-white rounded-2xl ring-1 ring-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Teacher</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Designation</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Subjects</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Experience</th>
                  <th className="text-right px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {teachers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-slate-400 text-sm">
                      No records yet — add your first one.
                    </td>
                  </tr>
                )}
                {teachers.map((t) => {
                  const color = trackColor(t.track);
                  return (
                    <tr key={t.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="grid place-items-center w-9 h-9 rounded-full text-white text-xs font-bold"
                            style={{ background: color }}
                          >
                            {initials(t.name)}
                          </div>
                          <div className="font-semibold text-slate-900">{t.name}</div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{t.title}</td>
                      <td className="px-5 py-4 text-slate-600">{t.subjects.join(", ")}</td>
                      <td className="px-5 py-4 text-slate-600">{t.experience}</td>
                      <td className="px-5 py-4 text-right">
                        <TeacherRowActions teacher={t} />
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