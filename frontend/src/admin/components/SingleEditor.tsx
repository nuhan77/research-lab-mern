"use client";

/**
 * Shared editor for single documents (about / home).
 * Sends the full document back so fields not shown in the form survive.
 */
import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { ImageUpload } from "./ImageUpload";
import { SubmitButton } from "./SubmitButton";
import type { UploadScope } from "../utils/fields";

export interface FieldDef {
  key: string;
  label: string;
  kind: "text" | "textarea" | "number" | "tags" | "image";
  uploadScope?: UploadScope;
}

export function SingleEditor({
  doc,
  loading,
  save,
  fields,
  title,
}: {
  doc: Record<string, any> | null;
  loading: boolean;
  save: (body: Record<string, unknown>) => Promise<void>;
  fields: FieldDef[];
  title: string;
}) {
  const [values, setValues] = useState<Record<string, any>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [busyFields, setBusyFields] = useState<Record<string, boolean>>({});
  const uploading = Object.values(busyFields).some(Boolean);

  // (Re)seed the form whenever the context document arrives / changes.
  useEffect(() => {
    if (doc) setValues(doc);
  }, [doc]);

  const set = (key: string, value: any) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (uploading) {
      setError("Please wait for the image upload to finish.");
      return;
    }
    setSaving(true);
    try {
      // Send the full document so fields not shown in the form survive.
      await save({ ...(doc ?? {}), ...values });
      setSaved(true);
    } catch (err: any) {
      setError(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl font-medium text-[var(--text-primary)]">{title}</h1>
      <form onSubmit={submit} className="max-w-2xl space-y-4">
        {loading && !doc && <p className="text-[var(--text-tertiary)]">Loading…</p>}
        {!loading && !doc && (
          <p className="text-[var(--text-tertiary)]">No document found. Saving will create it.</p>
        )}
        {fields.map((f) =>
          f.kind === "image" ? (
            <div key={f.key} className="block">
              <span className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                {f.label}
              </span>
              <ImageUpload
                value={String(values[f.key] ?? "")}
                onChange={(v) => set(f.key, v)}
                scope={f.uploadScope ?? "home"}
                onBusyChange={(busy) =>
                  setBusyFields((prev) => {
                    if (Boolean(prev[f.key]) === busy) return prev;
                    return { ...prev, [f.key]: busy };
                  })
                }
              />
            </div>
          ) : (
            <label key={f.key} className="block">
              <span className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                {f.label}
              </span>
              {f.kind === "textarea" ? (
                <textarea
                  value={String(values[f.key] ?? "")}
                  onChange={(e) => set(f.key, e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                />
              ) : f.kind === "tags" ? (
                <input
                  value={(values[f.key] ?? []).join(", ")}
                  onChange={(e) =>
                    set(f.key, e.target.value.split(",").map((x) => x.trim()).filter(Boolean))
                  }
                  placeholder="comma, separated"
                  className="w-full px-3 py-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                />
              ) : (
                <input
                  type={f.kind === "number" ? "number" : "text"}
                  value={String(values[f.key] ?? "")}
                  onChange={(e) => set(f.key, f.kind === "number" ? (e.target.value === "" ? "" : Number(e.target.value)) : e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                />
              )}
            </label>
          )
        )}
        {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
        {saved && !error && <p className="text-sm text-green-600">Saved.</p>}
        <SubmitButton
          saving={saving || uploading}
          disabled={saving || uploading}
          success={saved && !error}
          idleLabel={<span className="inline-flex items-center gap-2"><Save className="h-4 w-4" />Save</span>}
          savingLabel={uploading ? "Uploading…" : "Saving…"}
        />
      </form>
    </div>
  );
}
