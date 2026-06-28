import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import Chatbot from "@/components/chatbot/Chatbot";
import { getSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <>
      <Navbar settings={settings} />
      <main>{children}</main>
      <Footer settings={settings} />
      <Chatbot logoLetter={settings.logoLetter} />
    </>
  );
}