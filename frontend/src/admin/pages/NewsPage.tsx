"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Route } from "react-router-dom";
import type { AdminRow } from "../api/adminApi";
import { ConfirmDialog, ResourceFormModal } from "../components/Modal";
import { ResourceCard } from "../components/ResourceCard";
import { rowKey, useAdminContent } from "../contexts/AdminContentContext";
import type { ColumnConfig, FieldConfig } from "../utils/fields";
import { buildBody, initialForm, type AdminForm } from "../utils/form";

const resource = "news";
const label = "News";
const singular = "News Item";

const NEWS_CATEGORIES = [
  "Research",
  "Publications",
  "Awards",
  "Conferences",
  "Events",
  "Student Achievements",
  "Collaborations",
] as const;

const fields: FieldConfig[] = [
  { key: "ordering", label: "Order", kind: "number", required: true },
  { key: "title", label: "Title", kind: "text", required: true, placeholder: "News headline" },
  {
    key: "category",
    label: "News Type",
    kind: "select",
    options: [...NEWS_CATEGORIES],
    required: true,
    placeholder: "Select news type…",
  },
  { key: "date", label: "Date", kind: "date", required: true },
  {
    key: "content",
    label: "Content",
    kind: "textarea",
    required: true,
    rows: 12,
    expandable: true,
    placeholder: "Write the full news content (plain text or HTML)",
  },
  { key: "image", label: "Image", kind: "image", uploadScope: "news" },
  { key: "relatedProjects", label: "Related Projects", kind: "searchableRefList", refModel: "projects" },
  { key: "relatedPublications", label: "Related Publications", kind: "searchableRefList", refModel: "publications" },
  { key: "relatedPeople", label: "Related People", kind: "searchableRefList", refModel: "people" },
  { key: "relatedResearchAreas", label: "Related Research Areas", kind: "searchableRefList", refModel: "areas" },
  { key: "featured", label: "Featured", kind: "boolean" },
];

const columns: ColumnConfig[] = [
  { key: "category", label: "Type" },
  { key: "date", label: "Date" },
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

export function NewsPage() {
  const content = useAdminContent();
  const allRows = content.rowsFor(resource);
  const refOptions = content.refOptions;

  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminRow | null>(null);
  const [form, setForm] = useState<AdminForm>({});
  const [deleting, setDeleting] = useState<AdminRow | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const filtered = useMemo(() => {
    if (!query.trim()) return allRows;
    const q = query.toLowerCase();
    return allRows.filter((r) =>
      Object.entries(r).some(([key, v]) => key !== "_id" && key !== "slug" && String(v ?? "").toLowerCase().includes(q))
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
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-40 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] animate-pulse" />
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
        <p className="text-[var(--text-tertiary)]">No {label.toLowerCase()} found.</p>
      )}
      {!content.loading && filtered.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((row) => (
            <ResourceCard
              key={rowKey(row)}
              row={row}
              columns={columns}
              singular={singular}
              refOptions={refOptions}
              onEdit={() => openEdit(row)}
              onTogglePublish={() => togglePublish(row)}
              onDelete={() => setDeleting(row)}
            />
          ))}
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
            {String(deleting?.title ?? deleting?.name ?? "")} — this action cannot be undone. Related references will be cleaned up.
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

export const NewsRoute = <Route path="news" element={<NewsPage />} />;
