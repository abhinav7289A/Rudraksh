"use client";

import { useState } from "react";
import Modal from "./Modal";
import { TRACKS } from "@/lib/tracks";

const MODES = ["Online", "Offline", "Hybrid"] as const;

type Course = {
  id?: string;
  name: string;
  track: string;
  description: string;
  duration: string;
  mode: string;
  price: number;
  badge: string | null;
};

type Teacher = {
  id?: string;
  name: string;
  title: string;
  track: string;
  subjects: string[];
  experience: string;
  credential: string;
};

type Location = {
  id?: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  flagship: boolean;
};

type RecordType =
  | { type: "course"; record: Partial<Course> | null }
  | { type: "teacher"; record: Partial<Teacher> | null }
  | { type: "location"; record: Partial<Location> | null };

type Props = {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
} & RecordType;

const TITLES: Record<Props["type"], string> = {
  course: "Course",
  teacher: "Teacher",
  location: "Location",
};

const ENDPOINTS: Record<Props["type"], string> = {
  course: "/api/courses",
  teacher: "/api/teachers",
  location: "/api/locations",
};

export default function RecordForm(props: Props) {
  const { open, onClose, onSaved, type, record } = props;
  const isEdit = !!record?.id;
  const title = `${isEdit ? "Edit" : "Add"} ${TITLES[type]}`;

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setServerError(null);

    const fd = new FormData(e.currentTarget);
    const fieldErrors: Record<string, string> = {};
    let body: Record<string, unknown> = {};

    if (type === "course") {
      const name = String(fd.get("name") ?? "").trim();
      const track = String(fd.get("track") ?? "").trim();
      const description = String(fd.get("description") ?? "").trim();
      const duration = String(fd.get("duration") ?? "").trim();
      const mode = String(fd.get("mode") ?? "");
      const priceRaw = String(fd.get("price") ?? "").trim();
      const badge = String(fd.get("badge") ?? "").trim();

      if (name.length < 2) fieldErrors.name = "Name is required";
      if (!track) fieldErrors.track = "Track is required";
      if (description.length < 5) fieldErrors.description = "Add a short description";
      if (!duration) fieldErrors.duration = "Required";
      const price = Number(priceRaw);
      if (!Number.isFinite(price) || price < 0) fieldErrors.price = "Enter a valid price";

      body = { name, track, description, duration, mode, price, badge: badge || null };
    } else if (type === "teacher") {
      const name = String(fd.get("name") ?? "").trim();
      const ttitle = String(fd.get("title") ?? "").trim();
      const track = String(fd.get("track") ?? "").trim();
      const subjectsRaw = String(fd.get("subjects") ?? "");
      const experience = String(fd.get("experience") ?? "").trim();
      const credential = String(fd.get("credential") ?? "").trim();
      const subjects = subjectsRaw.split(",").map((s) => s.trim()).filter(Boolean);

      if (name.length < 2) fieldErrors.name = "Name is required";
      if (ttitle.length < 2) fieldErrors.title = "Designation is required";
      if (!track) fieldErrors.track = "Track is required";
      if (subjects.length === 0) fieldErrors.subjects = "At least one subject";
      if (!experience) fieldErrors.experience = "Required";
      if (!credential) fieldErrors.credential = "Required";

      body = { name, title: ttitle, track, subjects, experience, credential };
    } else {
      const city = String(fd.get("city") ?? "").trim();
      const address = String(fd.get("address") ?? "").trim();
      const phone = String(fd.get("phone") ?? "").trim();
      const hours = String(fd.get("hours") ?? "").trim();
      const flagship = fd.get("flagship") === "on";

      if (city.length < 2) fieldErrors.city = "City is required";
      if (address.length < 5) fieldErrors.address = "Address is required";
      if (!phone) fieldErrors.phone = "Required";
      if (!hours) fieldErrors.hours = "Required";

      body = { city, address, phone, hours, flagship };
    }

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setLoading(false);
      return;
    }

    const url = isEdit ? `${ENDPOINTS[type]}/${record!.id}` : ENDPOINTS[type];
    const method = isEdit ? "PATCH" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        setServerError("Couldn't save. Please check the fields and try again.");
        setLoading(false);
        return;
      }
      onSaved();
    } catch {
      setServerError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 transition disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="record-form"
            disabled={loading}
            className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60"
            style={{ background: "var(--accent)" }}
          >
            {loading ? "Saving..." : isEdit ? "Save" : `Add ${TITLES[type]}`}
          </button>
        </>
      }
    >
      <form id="record-form" onSubmit={onSubmit} className="space-y-4" noValidate>
        {type === "course" && <CourseFields record={record as Partial<Course> | null} errors={errors} />}
        {type === "teacher" && <TeacherFields record={record as Partial<Teacher> | null} errors={errors} />}
        {type === "location" && <LocationFields record={record as Partial<Location> | null} errors={errors} />}
        {serverError && <p className="text-xs text-rose-600">{serverError}</p>}
      </form>
    </Modal>
  );
}

// ---- Field primitives -------------------------------------------------------

function Field({
  label,
  name,
  defaultValue,
  error,
  type = "text",
  placeholder,
  as = "input",
  rows,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  error?: string;
  type?: string;
  placeholder?: string;
  as?: "input" | "textarea";
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      {as === "textarea" ? (
        <textarea
          name={name}
          defaultValue={defaultValue}
          rows={rows ?? 3}
          placeholder={placeholder}
          className="mt-1.5 w-full px-3 py-2.5 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition resize-none"
        />
      ) : (
        <input
          name={name}
          type={type}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="mt-1.5 w-full px-3 py-2.5 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition"
        />
      )}
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  );
}

function Select({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  options: readonly string[];
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <select
        name={name}
        defaultValue={defaultValue}
        className="mt-1.5 w-full px-3 py-2.5 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition bg-white"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function Combobox({
  label,
  name,
  defaultValue,
  options,
  error,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  options: readonly string[];
  error?: string;
  placeholder?: string;
}) {
  const listId = `${name}-options`;
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <input
        name={name}
        type="text"
        defaultValue={defaultValue}
        list={listId}
        placeholder={placeholder}
        autoComplete="off"
        className="mt-1.5 w-full px-3 py-2.5 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition"
      />
      <datalist id={listId}>
        {options.map((o) => (
          <option key={o} value={o} />
        ))}
      </datalist>
      {error ? (
        <p className="mt-1 text-xs text-rose-600">{error}</p>
      ) : (
        <p className="mt-1 text-[11px] text-slate-400">Pick a suggestion or type a new one</p>
      )}
    </div>
  );
}

// ---- Field groups -----------------------------------------------------------

function CourseFields({ record, errors }: { record: Partial<Course> | null; errors: Record<string, string> }) {
  return (
    <>
      <Field label="Name" name="name" defaultValue={record?.name} error={errors.name} placeholder="e.g. IELTS Band 8+ Intensive" />
      <Combobox
        label="Track"
        name="track"
        defaultValue={record?.track ?? TRACKS[0]}
        options={TRACKS}
        error={errors.track}
        placeholder="e.g. IELTS, JEE / NEET, Banking"
      />
      <Field
        label="Description"
        name="description"
        defaultValue={record?.description}
        error={errors.description}
        as="textarea"
        placeholder="Short description shown on the public site"
      />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Duration" name="duration" defaultValue={record?.duration} error={errors.duration} placeholder="8 weeks" />
        <Select label="Mode" name="mode" defaultValue={record?.mode ?? "Hybrid"} options={MODES} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Price (₹)" name="price" defaultValue={record?.price} error={errors.price} type="number" placeholder="24000" />
        <Field label="Badge (optional)" name="badge" defaultValue={record?.badge ?? ""} placeholder="Most popular" />
      </div>
    </>
  );
}

function TeacherFields({ record, errors }: { record: Partial<Teacher> | null; errors: Record<string, string> }) {
  return (
    <>
      <Field label="Name" name="name" defaultValue={record?.name} error={errors.name} placeholder="Dr. Ananya Rao" />
      <Field label="Designation" name="title" defaultValue={record?.title} error={errors.title} placeholder="Lead IELTS Trainer" />
      <Combobox
        label="Track"
        name="track"
        defaultValue={record?.track ?? TRACKS[0]}
        options={TRACKS}
        error={errors.track}
        placeholder="e.g. IELTS, JEE / NEET, Banking"
      />
      <Field
        label="Subjects (comma-separated)"
        name="subjects"
        defaultValue={record?.subjects?.join(", ") ?? ""}
        error={errors.subjects}
        placeholder="Writing, Speaking"
      />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Experience" name="experience" defaultValue={record?.experience} error={errors.experience} placeholder="12 yrs" />
        <Field label="Credential" name="credential" defaultValue={record?.credential} error={errors.credential} placeholder="Ex-British Council examiner" />
      </div>
    </>
  );
}

function LocationFields({ record, errors }: { record: Partial<Location> | null; errors: Record<string, string> }) {
  return (
    <>
      <Field label="City / Branch" name="city" defaultValue={record?.city} error={errors.city} placeholder="Delhi — Connaught Place" />
      <Field label="Address" name="address" defaultValue={record?.address} error={errors.address} as="textarea" rows={2} />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Phone" name="phone" defaultValue={record?.phone} error={errors.phone} placeholder="+91 98100 11223" />
        <Field label="Hours" name="hours" defaultValue={record?.hours} error={errors.hours} placeholder="Mon–Sat, 8am–9pm" />
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
        <input type="checkbox" name="flagship" defaultChecked={record?.flagship} className="w-4 h-4 rounded accent-[color:var(--accent)]" />
        Flagship branch
      </label>
    </>
  );
}