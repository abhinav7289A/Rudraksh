"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, GraduationCap, MapPin, MessageSquare, ExternalLink, LogOut, Menu, X, Settings } from "lucide-react";
import { useState } from "react";
import { signOutAction } from "@/app/admin/actions";

type Counts = { courses: number; teachers: number; locations: number; enquiries: number };

const NAV = [
  { href: "/admin/courses",   label: "Manage Courses",   icon: BookOpen,        key: "courses"   as const, badge: true },
  { href: "/admin/teachers",  label: "Manage Teachers",  icon: GraduationCap,   key: "teachers"  as const, badge: true },
  { href: "/admin/locations", label: "Manage Locations", icon: MapPin,          key: "locations" as const, badge: true },
  { href: "/admin/enquiries", label: "Enquiries",        icon: MessageSquare,   key: "enquiries" as const, badge: true },
  { href: "/admin/settings",  label: "Site Settings",    icon: Settings,        key: "settings"  as const, badge: false },
];

export default function Sidebar({ counts }: { counts: Counts }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const content = (
    <>
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="grid place-items-center w-9 h-9 rounded-lg text-white font-bold" style={{ background: "var(--accent)" }}>A</div>
          <div>
            <div className="font-heading text-sm font-bold text-white leading-tight">Apex Admin</div>
            <div className="text-[11px] text-slate-400">Console</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV.map(({ href, label, icon: Icon, key, badge }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition ${active ? "text-white" : "text-slate-400 hover:text-white hover:bg-white/5"}`}
              style={active ? { background: "var(--accent)" } : undefined}
            >
              <Icon size={16} />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${active ? "bg-white/20 text-white" : "bg-white/5 text-slate-400 group-hover:bg-white/10 group-hover:text-white"}`}>
                  {counts[key as keyof Counts]}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-1">
        <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition">
          <ExternalLink size={16} />
          View public site
        </Link>
        <form action={signOutAction}>
          <button type="submit" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition">
            <LogOut size={16} />
            Sign out
          </button>
        </form>
      </div>
    </>
  );

  return (
    <>
      <div className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-slate-900 text-white">
        <div className="flex items-center gap-2">
          <div className="grid place-items-center w-7 h-7 rounded-md text-white font-bold text-sm" style={{ background: "var(--accent)" }}>A</div>
          <span className="font-heading text-sm font-bold">Apex Admin</span>
        </div>
        <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg hover:bg-white/10" aria-label="Open menu">
          <Menu size={20} />
        </button>
      </div>

      {mobileOpen && (
        <>
          <div className="md:hidden fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="md:hidden fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 flex flex-col">
            <button onClick={() => setMobileOpen(false)} className="absolute top-4 right-4 p-1 rounded text-slate-400 hover:text-white" aria-label="Close menu">
              <X size={18} />
            </button>
            {content}
          </aside>
        </>
      )}

      <aside className="hidden md:flex md:flex-col w-64 bg-slate-900 min-h-screen sticky top-0">
        {content}
      </aside>
    </>
  );
}