import { Star } from "lucide-react";
import { formatINR } from "@/lib/format";
import { trackColor } from "@/lib/tracks";

type Course = {
  id: string;
  name: string;
  track: string;
  description: string;
  duration: string;
  mode: string;
  price: number;
  rating: number;
  badge: string | null;
};

export default function CourseCard({ course }: { course: Course }) {
  const color = trackColor(course.track);
  return (
    <article className="flex flex-col bg-white rounded-2xl ring-1 ring-slate-200 p-6 transition hover:-translate-y-1 hover:ring-slate-300 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: `color-mix(in srgb, ${color} 12%, transparent)`, color }}>
          {course.track}
        </span>
        <div className="flex items-center gap-1 text-sm font-semibold text-slate-700">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          {course.rating.toFixed(1)}
        </div>
      </div>

      <h3 className="mt-4 font-heading text-lg font-bold text-slate-900 leading-snug">
        {course.name}
        {course.badge && (
          <span className="ml-2 align-middle text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded" style={{ background: "var(--accent-10)", color: "var(--accent-d)" }}>
            {course.badge}
          </span>
        )}
      </h3>

      <p className="mt-2 text-sm text-slate-500 line-clamp-2">{course.description}</p>

      <div className="mt-5 flex items-center justify-between">
        <div className="text-xs text-slate-500">{course.duration} · {course.mode}</div>
        <div className="font-heading text-xl font-extrabold" style={{ color: "var(--accent-d)" }}>
          {formatINR(course.price)}
        </div>
      </div>

      <a href="#contact" className="mt-5 inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white hover:ring-transparent">
        View details
      </a>
    </article>
  );
}