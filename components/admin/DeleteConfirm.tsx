"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import Modal from "./Modal";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirmed: () => void;
  recordName: string;
  endpoint: string; // e.g. "/api/courses/abc123"
};

export default function DeleteConfirm({ open, onClose, onConfirmed, recordName, endpoint }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onDelete() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      if (!res.ok) {
        setError("Couldn't delete. Please try again.");
        setLoading(false);
        return;
      }
      onConfirmed();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title="Delete record?"
      footer={
        <>
          <button onClick={onClose} disabled={loading} className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 transition disabled:opacity-60">Cancel</button>
          <button onClick={onDelete} disabled={loading} className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 transition disabled:opacity-60">
            {loading ? "Deleting..." : "Delete"}
          </button>
        </>
      }
    >
      <div className="flex items-start gap-3">
        <div className="grid place-items-center w-10 h-10 rounded-full bg-rose-50 shrink-0">
          <Trash2 size={18} className="text-rose-600" />
        </div>
        <div className="text-sm text-slate-600">
          <p>
            &lsquo;<span className="font-semibold text-slate-900">{recordName}</span>&rsquo; will be permanently removed.
          </p>
          <p className="mt-1 text-slate-500">This can&apos;t be undone.</p>
          {error && <p className="mt-3 text-xs text-rose-600">{error}</p>}
        </div>
      </div>
    </Modal>
  );
}