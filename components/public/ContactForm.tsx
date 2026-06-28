"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check } from "lucide-react";
import { TRACKS } from "@/lib/tracks";

const trackValues = [...TRACKS] as [string, ...string[]];

const FormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  track: z.enum(trackValues),
  message: z.string().trim().min(5, "Tell us a bit more — at least 5 characters").max(2000),
});

type FormValues = z.infer<typeof FormSchema>;

export default function ContactForm() {
  const [success, setSuccess] = useState<{ firstName: string; track: string } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: { name: "", email: "", track: "IELTS", message: "" },
  });

  const selectedTrack = watch("track");

  async function onSubmit(values: FormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        setServerError("Something went wrong. Please try again.");
        return;
      }
      const firstName = values.name.trim().split(" ")[0];
      setSuccess({ firstName, track: values.track });
      reset();
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    }
  }

  if (success) {
    return (
      <div id="contact" className="rounded-2xl ring-1 ring-slate-200 p-8 bg-white text-center flex flex-col items-center justify-center min-h-[360px]">
        <div className="mx-auto w-12 h-12 rounded-full grid place-items-center" style={{ background: "var(--accent-10)" }}>
          <Check size={22} style={{ color: "var(--accent-d)" }} strokeWidth={3} />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">Thanks, {success.firstName}!</h3>
        <p className="mt-2 text-sm text-slate-600 max-w-sm">
          A counsellor will reach out within 24 hours to plan your {success.track} prep.
        </p>
        <button
          onClick={() => setSuccess(null)}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 transition"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form id="contact" onSubmit={handleSubmit(onSubmit)} className="rounded-2xl ring-1 ring-slate-200 p-6 bg-white" noValidate>
      <h3 className="font-heading text-lg font-bold text-slate-900">Request a callback</h3>
      <p className="mt-1 text-sm text-slate-500">A counsellor will get in touch within 24 hours.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700">Full name</label>
          <input type="text" {...register("name")} placeholder="Your name" className="mt-1.5 w-full px-3 py-2.5 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition" />
          {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Email</label>
          <input type="email" {...register("email")} placeholder="you@example.com" className="mt-1.5 w-full px-3 py-2.5 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition" />
          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Interested in</label>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {TRACKS.map((t) => {
              const active = selectedTrack === t;
              return (
                <button key={t} type="button" onClick={() => setValue("track", t, { shouldValidate: true })} className={`px-3 py-2 rounded-lg text-xs font-semibold transition ${active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"}`}>
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Message</label>
          <textarea {...register("message")} placeholder="What's your target & timeline?" rows={3} className="mt-1.5 w-full px-3 py-2.5 rounded-lg ring-1 ring-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] transition resize-none" />
          {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message.message}</p>}
        </div>

        {serverError && <p className="text-xs text-rose-600">{serverError}</p>}

        <button type="submit" disabled={isSubmitting} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed" style={{ background: "var(--accent)" }}>
          {isSubmitting ? "Sending..." : (<><span>Request a callback</span><ArrowRight size={16} /></>)}
        </button>
      </div>
    </form>
  );
}