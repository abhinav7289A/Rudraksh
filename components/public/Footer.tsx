import Link from "next/link";
import type { SiteSettings } from "@/lib/site-settings";

export default function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="container-app py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid place-items-center w-9 h-9 rounded-lg text-white font-bold" style={{ background: "var(--accent)" }}>
              {settings.logoLetter}
            </div>
            <span className="font-heading text-lg font-bold text-white">
              {settings.brandPrimary}<span style={{ color: "var(--accent)" }}>{settings.brandAccent}</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-400 max-w-xs">{settings.footerDescription}</p>
        </div>

        <div>
          <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#courses" className="hover:text-white transition">Courses</a></li>
            <li><a href="#faculty" className="hover:text-white transition">Faculty</a></li>
            <li><a href="#locations" className="hover:text-white transition">Locations</a></li>
            <li><Link href="/admin/login" className="hover:text-white transition">Admin Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">Get in touch</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={`mailto:${settings.contactEmail}`} className="hover:text-white transition">{settings.contactEmail}</a></li>
            <li><a href={`tel:${settings.contactPhone.replace(/\s/g, "")}`} className="hover:text-white transition">{settings.contactPhone}</a></li>
            <li>{settings.contactAddress}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>© 2026 {settings.brandPrimary} {settings.brandAccent}. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}