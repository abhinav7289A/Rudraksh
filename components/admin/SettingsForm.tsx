"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Save } from "lucide-react";
import type { SiteSettings } from "@/lib/site-settings";

type Props = { settings: SiteSettings };

const FIELDS = [
  "brandPrimary", "brandAccent", "logoLetter",
  "heroPill", "heroHeadline1", "heroHeadline2", "heroDescription",
  "stat1Value", "stat1Label", "stat2Value", "stat2Label",
  "stat3Value", "stat3Label", "stat4Value", "stat4Label",
  "coursesEyebrow", "coursesTitle", "coursesDescription",
  "facultyEyebrow", "facultyTitle", "facultyDescription",
  "locationsEyebrow", "locationsTitle", "locationsDescription",
  "footerDescription", "contactEmail", "contactPhone", "contactAddress",
] as const;

export default function SettingsForm({ settings }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setSaved(false);
    setError(null);

    const fd = new FormData(e.currentTarget);
    const body: Record<string, string> = {};
    for (const key of FIELDS) {
      body[key] = String(fd.get(key) ?? "").trim();
    }

    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data?.error === "Validation failed" ? "Please check the fields — some values are invalid." : "Couldn't save. Please try again.");
        setLoading(false);
        return;
      }
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 3000);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 pb-24" noValidate>
      <Section title="Brand" description="Name and logo letter used across the navbar, footer and chatbot.">
        <Row>
          <TextField label="Primary name (dark)" name="brandPrimary" defaultValue={settings.brandPrimary} placeholder="Apex" />
          <TextField label="Accent name (emerald)" name="brandAccent" defaultValue={settings.brandAccent} placeholder="Academy" />
          <TextField label="Logo letter" name="logoLetter" defaultValue={settings.logoLetter} placeholder="A" />
        </Row>
      </Section>

      <Section title="Hero" description="The first thing visitors see on the homepage.">
        <TextField label="Pill text" name="heroPill" defaultValue={settings.heroPill} />
        <Row>
          <TextField label="Headline line 1" name="heroHeadline1" defaultValue={settings.heroHeadline1} />
          <TextField label="Headline line 2 (emerald)" name="heroHeadline2" defaultValue={settings.heroHeadline2} />
        </Row>
        <TextField label="Description" name="heroDescription" defaultValue={settings.heroDescription} as="textarea" rows={3} />
      </Section>

      <Section title="Hero stats" description="Four numbers shown at the bottom of the hero.">
        {[1, 2, 3, 4].map((n) => (
          <Row key={n}>
            <TextField label={`Stat ${n} value`} name={`stat${n}Value`} defaultValue={settings[`stat${n}Value` as keyof SiteSettings] as string} />
            <TextField label={`Stat ${n} label`} name={`stat${n}Label`} defaultValue={settings[`stat${n}Label` as keyof SiteSettings] as string} />
          </Row>
        ))}
      </Section>

      <Section title="Programs section" description="Header text above the courses grid.">
        <TextField label="Eyebrow" name="coursesEyebrow" defaultValue={settings.coursesEyebrow} />
        <TextField label="Title" name="coursesTitle" defaultValue={settings.coursesTitle} />
        <TextField label="Description" name="coursesDescription" defaultValue={settings.coursesDescription} as="textarea" rows={2} />
      </Section>

      <Section title="Faculty section" description="Header text above the teachers grid.">
        <TextField label="Eyebrow" name="facultyEyebrow" defaultValue={settings.facultyEyebrow} />
        <TextField label="Title" name="facultyTitle" defaultValue={settings.facultyTitle} />
        <TextField label="Description" name="facultyDescription" defaultValue={settings.facultyDescription} as="textarea" rows={2} />
      </Section>

      <Section title="Locations section" description="Header text above the branches grid.">
        <TextField label="Eyebrow" name="locationsEyebrow" defaultValue={settings.locationsEyebrow} />
        <TextField label="Title" name="locationsTitle" defaultValue={settings.locationsTitle} />
        <TextField label="Description" name="locationsDescription" defaultValue={settings.locationsDescription} as="textarea" rows={2} />
      </Section>

      <Section title="Footer & contact" description="Tagline and contact details shown in the footer.">
        <TextField label="Footer tagline" name="footerDescription" defaultValue={settings.footerDescription} as="textarea" rows={2} />
        <Row>
          <TextField label="Email" name="contactEmail" defaultValue={settings.contactEmail} type="email" />
          <TextField label="Phone" name="contactPhone" defaultValue={settings.contactPhone} />
        </Row>
        <TextField label="Address line" name="contactAddress" defaultValue={settings.contactAddress} />
      </Section>

      {/* Sticky save bar */}
      <div className="fixed bottom-0 left-0 right-0 md:left-64 bg-white border-t border-slate-200 z-20">
        <div className="px-6 py-3 flex items-center justify-between gap-3">
          <div className="text-sm">
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-[color:var(--accent-d)] font-semibold">
                <Check size={14} />
                Saved · public site updated
              </span>
            )}
            {error && <span className="text-rose-600">{error}</span>}
            {!saved && !error && <span className="text-slate-400">Edit anything, then save to publish.</span>}
          </div>
          <button type="submit" disabled={loading} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60" style={{ background: "var(--accent)" }}>
            <Save size={14} />
            {loading ? "Saving..." : "Save changes"}
          </button>
        </div>
      </div>
    </form>
  );
}

// ---- helpers ---------------------------------------------------------------

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl ring-1 ring-slate-200 p-6 md:p-7">
      <h2 className="font-heading text-base font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
      <div className="mt-5 space-y-3">{children}</div>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{children}</div>;
}

function TextField({ label, name, defaultValue, placeholder, type = "text", as = "input", rows }: { label: string; name: string; defaultValue?: string; placeholder?: string; type?: string; as?: "input" | "textarea"; rows?: number; }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      {as === "textarea" ? (
        <textarea name={name} defaultValue={defaultValue} placeholder={placeholder} rows={rows ?? 3} className="mt-1.5 w-full px-3 py-2.5 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition resize-none" />
      ) : (
        <input name={name} type={type} defaultValue={defaultValue} placeholder={placeholder} className="mt-1.5 w-full px-3 py-2.5 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition" />
      )}
    </div>
  );
}