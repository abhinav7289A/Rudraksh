import Topbar from "@/components/admin/Topbar";
import StatStrip from "@/components/admin/StatStrip";
import { getCounts } from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { trackColor } from "@/lib/tracks";

export default async function AdminEnquiriesPage() {
  const [enquiries, counts] = await Promise.all([
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } }),
    getCounts(),
  ]);

  return (
    <>
      <Topbar title="Enquiries" meta={`${counts.enquiries} submissions · newest first`} />
      <div className="p-6 space-y-6">
        <StatStrip counts={counts} active="enquiries" />

        <div className="bg-white rounded-2xl ring-1 ring-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Name</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Email</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Track</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Message</th>
                  <th className="text-right px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.length === 0 && (
                  <tr><td colSpan={5} className="px-5 py-10 text-center text-slate-400 text-sm">No enquiries yet.</td></tr>
                )}
                {enquiries.map((e) => {
                  const color = trackColor(e.track);
                  return (
                    <tr key={e.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition">
                      <td className="px-5 py-4 font-semibold text-slate-900">{e.name}</td>
                      <td className="px-5 py-4 text-slate-600">
                        <a href={`mailto:${e.email}`} className="hover:text-[color:var(--accent-d)] transition">{e.email}</a>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: `color-mix(in srgb, ${color} 12%, transparent)`, color }}>{e.track}</span>
                      </td>
                      <td className="px-5 py-4 text-slate-600 max-w-md"><div className="line-clamp-2">{e.message}</div></td>
                      <td className="px-5 py-4 text-right text-xs text-slate-400 whitespace-nowrap">{new Date(e.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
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