export default function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <div
        className="text-xs font-bold uppercase tracking-widest"
        style={{ color: "var(--accent-d)" }}
      >
        {eyebrow}
      </div>
      <h2
        className="mt-3 font-heading font-extrabold"
        style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.1 }}
      >
        {title}
      </h2>
      <p className="mt-3 text-slate-600 text-base md:text-lg">{description}</p>
    </div>
  );
}