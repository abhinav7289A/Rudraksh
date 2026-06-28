"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Lock, Menu, X } from "lucide-react";
import type { SiteSettings } from "@/lib/site-settings";

const links = [
  { label: "Courses", href: "#courses" },
  { label: "Faculty", href: "#faculty" },
  { label: "Locations", href: "#locations" },
];

export default function Navbar({ settings }: { settings: SiteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/85 backdrop-blur shadow-sm border-b border-slate-200" : "bg-transparent"}`}>
      <div className="container-app flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid place-items-center w-9 h-9 rounded-lg text-white font-bold" style={{ background: "var(--accent)" }}>
            {settings.logoLetter}
          </div>
          <span className="font-heading text-lg font-bold text-slate-900">
            {settings.brandPrimary}<span style={{ color: "var(--accent-d)" }}>{settings.brandAccent}</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="px-3 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a href="#contact" className="px-3 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition">Contact</a>
          <Link href="/admin/login" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:-translate-y-0.5 transition">
            <Lock size={14} />
            Admin Login
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <Link href="/admin/login" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold whitespace-nowrap">
            <Lock size={12} />
            Admin
          </Link>
          <button onClick={() => setOpen(!open)} className="p-2 rounded-lg text-slate-700 hover:bg-slate-100" aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="container-app py-3 flex flex-col gap-1">
            {[...links, { label: "Contact", href: "#contact" }].map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-3 py-3 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}