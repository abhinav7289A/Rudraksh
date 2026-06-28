"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2 } from "lucide-react";
import RecordForm from "./RecordForm";
import DeleteConfirm from "./DeleteConfirm";

type Location = {
  id: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  flagship: boolean;
};

export function AddLocationButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-[var(--accent)] transition">
        <Plus size={16} />
        Add Location
      </button>
      <RecordForm type="location" record={null} open={open} onClose={() => setOpen(false)} onSaved={() => { setOpen(false); router.refresh(); }} />
    </>
  );
}

export function LocationRowActions({ location }: { location: Location }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  return (
    <div className="flex items-center justify-end gap-1">
      <button onClick={() => setEditing(true)} className="p-2 rounded-lg text-slate-500 hover:text-[color:var(--accent-d)] hover:bg-slate-100 transition" aria-label="Edit"><Pencil size={15} /></button>
      <button onClick={() => setDeleting(true)} className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-slate-100 transition" aria-label="Delete"><Trash2 size={15} /></button>
      <RecordForm type="location" record={location} open={editing} onClose={() => setEditing(false)} onSaved={() => { setEditing(false); router.refresh(); }} />
      <DeleteConfirm open={deleting} onClose={() => setDeleting(false)} onConfirmed={() => { setDeleting(false); router.refresh(); }} recordName={location.city} endpoint={`/api/locations/${location.id}`} />
    </div>
  );
}