import { Check } from "lucide-react";
import { trackColor } from "@/lib/tracks";

type Teacher = {
  id: string;
  name: string;
  title: string;
  track: string;
  subjects: string[];
  experience: string;
  credential: string;
  photoUrl: string | null;
};

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

export default function FacultyCard({ teacher }: { teacher: Teacher }) {
  const color = trackColor(teacher.track);
  return (
    <article className="bg-white rounded-2xl ring-1 ring-slate-200 p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative inline-block">
        {teacher.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={teacher.photoUrl}
            alt={teacher.name}
            className="w-[84px] h-[84px] rounded-full object-cover ring-2 ring-white shadow-md"
          />
        ) : (
          <div
            className="w-[84px] h-[84px] rounded-full grid place-items-center text-white font-heading text-2xl font-bold ring-2 ring-white shadow-md"
            style={{ background: color }}
          >
            {initials(teacher.name)}
          </div>
        )}
        <span
          className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full grid place-items-center ring-2 ring-white"
          style={{ background: color }}
        >
          <Check size={12} className="text-white" strokeWidth={3} />
        </span>
      </div>

      <h3 className="mt-4 font-heading text-[17px] font-bold text-slate-900">
        {teacher.name}
      </h3>
      <div className="mt-1 text-[13.5px] font-semibold" style={{ color }}>
        {teacher.title}
      </div>
      <p className="mt-2 text-sm text-slate-500">
        {teacher.credential} · {teacher.experience}
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {teacher.subjects.map((s) => (
          <span
            key={s}
            className="px-2.5 py-1 rounded-full text-xs font-medium"
            style={{
              background: `color-mix(in srgb, ${color} 12%, transparent)`,
              color,
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}