import Topbar from "@/components/admin/Topbar";
import StatStrip from "@/components/admin/StatStrip";
import { AddLocationButton, LocationRowActions } from "@/components/admin/LocationTableActions";
import { getLocations, getCounts } from "@/lib/data";

export default async function AdminLocationsPage() {
  const [locations, counts] = await Promise.all([getLocations(), getCounts()]);

  return (
    <>
      <Topbar
        title="Manage Locations"
        meta={`${counts.locations} records · changes reflect on the public site`}
        action={<AddLocationButton />}
      />
      <div className="p-6 space-y-6">
        <StatStrip counts={counts} active="locations" />

        <div className="bg-white rounded-2xl ring-1 ring-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Branch</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Phone</th>
                  <th className="text-left px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Hours</th>
                  <th className="text-right px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {locations.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-10 text-center text-slate-400 text-sm">
                      No records yet — add your first one.
                    </td>
                  </tr>
                )}
                {locations.map((l) => (
                  <tr key={l.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">{l.city}</span>
                        {l.flagship && (
                          <span
                            className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded text-white"
                            style={{ background: "var(--accent)" }}
                          >
                            Flagship
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{l.phone}</td>
                    <td className="px-5 py-4 text-slate-600">{l.hours}</td>
                    <td className="px-5 py-4 text-right">
                      <LocationRowActions location={l} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}