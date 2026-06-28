type Props = {
  title: string;
  meta: string;
  action?: React.ReactNode; // we'll plug in the "Add" button here in Phase 7b
};

export default function Topbar({ title, meta, action }: Props) {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="flex items-center justify-between gap-3 h-[68px] px-6">
        <div className="min-w-0">
          <h1 className="font-heading text-lg font-bold text-slate-900 truncate">{title}</h1>
          <p className="text-xs text-slate-500 truncate">{meta}</p>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}