import { MapPin, Phone, Clock } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ContactForm from "./ContactForm";
import type { SiteSettings } from "@/lib/site-settings";

type Location = {
  id: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  flagship: boolean;
};

export default function Locations({ locations, settings }: { locations: Location[]; settings: SiteSettings }) {
  return (
    <section id="locations" className="py-16 md:py-20">
      <div className="container-app">
        <SectionHeader
          eyebrow={settings.locationsEyebrow}
          title={settings.locationsTitle}
          description={settings.locationsDescription}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {locations.map((loc) => (
            <article key={loc.id} className="relative bg-white rounded-2xl p-6 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg hover:ring-slate-300" style={loc.flagship ? { boxShadow: "0 0 0 2px var(--accent)" } : undefined}>
              {loc.flagship && (
                <span className="absolute top-4 right-4 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide text-white" style={{ background: "var(--accent)" }}>Flagship</span>
              )}
              <div className="flex items-center gap-2">
                <MapPin size={16} style={{ color: "var(--accent-d)" }} />
                <h3 className="font-heading text-[17px] font-bold text-slate-900">{loc.city}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-500">{loc.address}</p>
              <div className="mt-4 space-y-2">
                <a href={`tel:${loc.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-sm text-slate-700 hover:text-[color:var(--accent-d)] transition">
                  <Phone size={14} />
                  {loc.phone}
                </a>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Clock size={14} />
                  {loc.hours}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="rounded-2xl ring-1 ring-slate-200 min-h-[360px] bg-slate-100 grid place-items-center text-slate-400 text-sm relative overflow-hidden">
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(45deg, rgb(148 163 184 / 0.3) 0px, rgb(148 163 184 / 0.3) 1px, transparent 1px, transparent 16px)" }} />
            <div className="relative flex flex-col items-center gap-2">
              <MapPin size={28} style={{ color: "var(--accent)" }} />
              <span>Map view (wire up later)</span>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}