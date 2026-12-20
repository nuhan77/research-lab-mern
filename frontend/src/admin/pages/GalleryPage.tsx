"use client";

import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, Power, ImageOff } from "lucide-react";
import { Route } from "react-router-dom";
import type { AdminRow } from "../api/adminApi";
import { ConfirmDialog, ResourceFormModal } from "../components/Modal";
import { rowKey, useAdminContent } from "../contexts/AdminContentContext";
import type { FieldConfig } from "../utils/fields";
import { buildBody, initialForm, type AdminForm } from "../utils/form";

const resource = "gallery";
const label = "Gallery";
const singular = "Gallery Image";

const fields: FieldConfig[] = [
  { key: "ordering", label: "Order", kind: "number", required: true },
  { key: "image", label: "Image", kind: "image", uploadScope: "gallery", required: true },
  { key: "caption", label: "Caption", kind: "text", placeholder: "Optional description shown under the photo" },
];

function mapServerErrors(err: any): Record<string, string> | undefined {
  const serverErrors = err?.body?.errors;
  if (!Array.isArray(serverErrors)) return undefined;
  const out: Record<string, string> = {};
  for (const e of serverErrors) {
    if (e?.field && e?.message && !out[e.field]) out[e.field] = String(e.message);
  }
  return Object.keys(out).length ? out : undefined;
}

export function GalleryPage() {
  const content = useAdminContent();
  const allRows = content.rowsFor(resource);

  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminRow | null>(null);
  const [form, setForm] = useState<AdminForm>({});
  const [deleting, setDeleting] = useState<AdminRow | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const refOptions = content.refOptions;

  const filtered = useMemo(() => {
    if (!query.trim()) return allRows;
    const q = query.toLowerCase();
    return allRows.filter((r) =>
      Object.entries(r).some(
        ([key, v]) => key !== "_id" && key !== "slug" && key !== "ordering" && key !== "isPublished" && String(v ?? "").toLowerCase().includes(q)
      )
    );
  }, [allRows, query]);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...initialForm(resource, fields, null, refOptions), ordering: String(allRows.length + 1) });
    setModalOpen(true);
  };

  const openEdit = (row: AdminRow) => {
    setEditing(row);
    setForm(initialForm(resource, fields, row, refOptions));
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const body = buildBody(fields, form);
    try {
      if (editing) await content.updateResource(resource, rowKey(editing), body);
      else await content.createResource(resource, body);
    } catch (err: any) {
      const mapped = mapServerErrors(err);
      if (mapped) err.clientErrors = mapped;
      throw err;
    }
  };

  const togglePublish = async (row: AdminRow) => {
    try {
      await content.setResourcePublished(resource, rowKey(row), !row.isPublished);
    } catch (e: any) {
      alert(e.message || "Publish toggle failed");
    }
  };

  const confirmDelete = async () => {
    if (!deleting || deleteBusy) return;
    setDeleteBusy(true);
    try {
      await content.deleteResource(resource, rowKey(deleting));
      setDeleting(null);
    } catch (e: any) {
      alert(e.message || "Delete failed");
    } finally {
      setDeleteBusy(false);
    }
  };

  const imageFor = (row: AdminRow) => String(row.image ?? row.src ?? "");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
          <input
            type="search"
            placeholder={`Search ${label.toLowerCase()}...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 pr-3 py-2 w-64 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
            aria-label={`Search ${label.toLowerCase()}`}
          />
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white font-medium hover:opacity-90 transition"
        >
          <Plus className="w-4 h-4" /> New {singular}
        </button>
      </div>

      {content.loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-56 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] animate-pulse" />
          ))}
        </div>
      )}

      {content.error && !content.loading && (
        <div className="flex items-center justify-between rounded-2xl border border-red-500/30 bg-red-500/5 p-4" role="alert">
          <p className="text-sm text-red-500">{content.error}</p>
          <button
            type="button"
            onClick={() => content.reload(resource)}
            className="px-3 py-1.5 text-sm rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {!content.loading && !content.error && filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--border-primary)] py-16 text-center">
          <ImageOff className="w-8 h-8 text-[var(--text-tertiary)]" aria-hidden="true" />
          <p className="text-sm text-[var(--text-tertiary)]">
            {query ? "No gallery images match your search." : "No gallery images yet. Add one to get started."}
          </p>
        </div>
      )}

      {!content.loading && filtered.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((row) => {
            const img = imageFor(row);
            return (
              <article
                key={rowKey(row)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] transition-[border-color,box-shadow] duration-200 hover:border-[var(--accent-primary)]/40 hover:shadow-lg hover:shadow-black/5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-tertiary)]">
                  {img ? (
                    <img
                      src={img}
                      alt={String(row.caption ?? "")}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[var(--text-tertiary)]">
                      <ImageOff className="w-6 h-6" aria-hidden="true" />
                    </div>
                  )}
                  <div className="absolute left-2 top-2 flex gap-1.5">
                    {row.isPublished ? (
                      <span className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-green-500/15 text-green-600">Published</span>
                    ) : (
                      <span className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-red-500/15 text-red-600">Draft</span>
                    )}
                  </div>
                </div>

                <div className="flex-1 px-4 py-3">
                  <p className="text-sm text-[var(--text-primary)] line-clamp-2 min-h-[2.5rem]">
                    {String(row.caption ?? "") || <span className="text-[var(--text-tertiary)] italic">No caption</span>}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                    {row.ordering !== undefined && row.ordering !== null ? `Order ${Number(row.ordering) + 1}` : ""}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border-primary)] px-4 py-2.5">
                  <span className="text-xs text-[var(--text-tertiary)]">
                    {row.isPublished ? "Visible on site" : "Hidden"}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(row)}
                      className="p-1.5 rounded-lg text-[var(--text-tertiary)] transition-colors hover:bg-[var(--accent-primary)]/10 hover:text-[var(--accent-primary)]"
                      aria-label={`Edit ${singular}`}
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePublish(row)}
                      className="p-1.5 rounded-lg text-[var(--text-tertiary)] transition-colors hover:bg-amber-500/10 hover:text-amber-600"
                      aria-label={`Toggle publish for ${singular}`}
                    >
                      <Power className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleting(row)}
                      className="p-1.5 rounded-lg text-[var(--text-tertiary)] transition-colors hover:bg-red-500/10 hover:text-red-500"
                      aria-label={`Delete ${singular}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ResourceFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${singular}` : `Add ${singular}`}
        fields={fields}
        form={form}
        setForm={setForm}
        refOptions={refOptions}
        editing={Boolean(editing)}
        total={allRows.length}
        onSave={handleSubmit}
        submitLabel={editing ? "Save Changes" : `Add ${singular}`}
        savingLabel="Saving..."
        size="lg"
      />

      <ConfirmDialog
        isOpen={!!deleting}
        onClose={() => {
          if (!deleteBusy) setDeleting(null);
        }}
        title={`Delete this ${singular}?`}
        message={
          <p className="text-sm text-[var(--text-secondary)]">
            {String(deleting?.caption ?? deleting?.image ?? deleting?.src ?? "") || "This image"} — this action
            cannot be undone. The image will be removed from Cloudinary.
          </p>
        }
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        loading={deleteBusy}
        variant="destructive"
      />
    </div>
  );
}

export const GalleryRoute = <Route path="gallery" element={<GalleryPage />} />;
