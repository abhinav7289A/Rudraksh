import { ArrowRight } from "lucide-react";
import type { SiteSettings } from "@/lib/site-settings";

export default function Hero({ settings }: { settings: SiteSettings }) {
  const stats = [
    { value: settings.stat1Value, label: settings.stat1Label },
    { value: settings.stat2Value, label: settings.stat2Label },
    { value: settings.stat3Value, label: settings.stat3Label },
    { value: settings.stat4Value, label: settings.stat4Label },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-900 hero-dots">
      <div className="absolute -top-20 -right-32 w-[480px] h-[480px] rounded-full blur-3xl pointer-events-none" style={{ background: "var(--accent-25)" }} />

      <div className="container-app relative py-20 md:py-28">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-white ring-1 ring-white/15 bg-white/5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "var(--accent)" }} />
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "var(--accent)" }} />
          </span>
          {settings.heroPill}
        </div>

        <h1 className="mt-6 font-heading font-extrabold text-white" style={{ fontSize: "clamp(40px, 5vw, 76px)", lineHeight: 0.98 }}>
          {settings.heroHeadline1}
          <br />
          <span style={{ color: "var(--accent)" }}>{settings.heroHeadline2}</span>
        </h1>

        <div className="mt-10 grid md:grid-cols-2 gap-8 items-end">
          <p className="text-slate-300 text-base md:text-lg max-w-xl">{settings.heroDescription}</p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a href="#courses" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-white transition hover:-translate-y-0.5" style={{ background: "var(--accent)" }}>
              Explore Courses <ArrowRight size={16} />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-white ring-1 ring-white/20 hover:bg-white/5 transition hover:-translate-y-0.5">
              Book a free demo
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-3xl md:text-4xl font-extrabold text-white">{s.value}</div>
              <div className="text-sm text-slate-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}