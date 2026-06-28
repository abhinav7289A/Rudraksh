import Topbar from "@/components/admin/Topbar";
import SettingsForm from "@/components/admin/SettingsForm";
import { getSiteSettings } from "@/lib/site-settings";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <Topbar title="Site Settings" meta="Branding, hero, section headers, footer — all in one place" />
      <div className="p-6">
        <SettingsForm settings={settings} />
      </div>
    </>
  );
}