import Link from "next/link";
import { BookOpen, GraduationCap, MapPin } from "lucide-react";

type Counts = { courses: number; teachers: number; locations: number; enquiries: number };

const ITEMS = [
  { key: "courses" as const, label: "Courses", href: "/admin/courses", icon: BookOpen },
  { key: "teachers" as const, label: "Teachers", href: "/admin/teachers", icon: GraduationCap },
  { key: "locations" as const, label: "Locations", href: "/admin/locations", icon: MapPin },
];

export default function StatStrip({ counts, active }: { counts: Counts; active?: "courses" | "teachers" | "locations" | "enquiries" }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {ITEMS.map(({ key, label, href, icon: Icon }) => {
        const isActive = active === key;
        return (
          <Link key={key} href={href} className={`bg-white rounded-2xl ring-1 p-5 transition hover:-translate-y-0.5 hover:shadow-md flex items-center gap-4 ${isActive ? "ring-2" : "ring-slate-200 hover:ring-slate-300"}`} style={isActive ? { boxShadow: "0 0 0 2px var(--accent)" } : undefined}>
            <div className="grid place-items-center w-10 h-10 rounded-lg" style={{ background: "var(--accent-10)" }}>
              <Icon size={18} style={{ color: "var(--accent-d)" }} />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-slate-500 uppercase tracking-wider">{label}</div>
              <div className="font-heading text-2xl font-extrabold text-slate-900">{counts[key]}</div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}