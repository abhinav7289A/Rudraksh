import Sidebar from "@/components/admin/Sidebar";
import { getCounts } from "@/lib/data";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const counts = await getCounts();

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar counts={counts} />
      <div className="flex-1 min-w-0 flex flex-col">{children}</div>
    </div>
  );
}