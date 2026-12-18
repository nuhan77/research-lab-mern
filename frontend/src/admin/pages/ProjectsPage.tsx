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

const resource = "projects";
const label = "Projects";
const singular = "Project";

const fields: FieldConfig[] = [
  { key: "ordering", label: "Order", kind: "number", required: true },
  { key: "title", label: "Title", kind: "text", required: true },
  { key: "shortDescription", label: "Short Description", kind: "textarea", rows: 4, required: true },
  { key: "description", label: "Description", kind: "textarea", rows: 8, expandable: true, required: true },
  { key: "researchArea", label: "Research Area", kind: "ref", refModel: "areas", placeholder: "Select a research area…", required: true },
  { key: "status", label: "Status", kind: "select", options: ["Ongoing", "Completed", "Planned"], placeholder: "Select a status…", required: true },
  { key: "startDate", label: "Start Date", kind: "date", required: true },
  { key: "endDate", label: "End Date", kind: "date", required: true },
  { key: "supervisor", label: "Supervisor", kind: "ref", refModel: "people", placeholder: "Select a supervisor…" },
  { key: "teamMembers", label: "Team Members", kind: "searchableRefList", refModel: "people", required: true, minItems: 1 },
  { key: "outcomes", label: "Outcomes", kind: "tagInput" },
  { key: "publications", label: "Publications", kind: "searchableRefList", refModel: "publications" },
  { key: "thumbnail", label: "Thumbnail", kind: "image", uploadScope: "project-thumbnail" },
  { key: "images", label: "Images", kind: "imageList", uploadScope: "project-gallery" },
  { key: "featured", label: "Featured", kind: "boolean" },
];

const columns: ColumnConfig[] = [
  { key: "researchArea", label: "Research Area", refModel: "areas" },
  { key: "status", label: "Status" },
];

/** Format a Date as a local YYYY-MM-DD string (no UTC shift). */
function toDateInput(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Add calendar months, clamping the day to the target month's last day. */
function addMonths(date: Date, months: number): Date {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(date.getDate(), lastDay));
  return target;
}

export function ProjectsPage() {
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
      Object.entries(r).some(
        ([key, v]) => key !== "_id" && key !== "slug" && String(v ?? "").toLowerCase().includes(q)
      )
    );
  }, [allRows, query]);

  const openCreate = () => {
    const now = new Date();
    const supervisor =
      (refOptions.people ?? []).find((o) => /jalal uddin/i.test(o.label))?.value ?? "";
    setEditing(null);
    setForm({
      ...initialForm(resource, fields, null, refOptions),
      ordering: String(allRows.length + 1),
      startDate: toDateInput(now),
      endDate: toDateInput(addMonths(now, 4)),
      supervisor,
    });
    setModalOpen(true);
  };

  const openEdit = (row: AdminRow) => {
    setEditing(row);
    setForm(initialForm(resource, fields, row, refOptions));
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const body = buildBody(fields, form);
    // Category is no longer edited in the form; keep it in sync with the
    // selected research area so listing filters and cards keep working.
    const area = (refOptions.areas ?? []).find((o) => o.value === form.researchArea);
    if (area) body.category = area.label;
    if (editing) await content.updateResource(resource, rowKey(editing), body);
    else await content.createResource(resource, body);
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
            placeholder={`Search ${label.toLowerCase()}…`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 pr-3 py-2 w-64 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
          />
        </div>
        <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white font-medium hover:opacity-90 transition">
          <Plus className="w-4 h-4" /> New {singular}
        </button>
      </div>

      {content.loading && (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-40 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] animate-pulse" />)}
        </div>
      )}

      {content.error && !content.loading && (
        <div className="flex items-center justify-between rounded-2xl border border-red-500/30 bg-red-500/5 p-4" role="alert">
          <p className="text-sm text-red-500">{content.error}</p>
          <button type="button" onClick={() => content.reload(resource)} className="px-3 py-1.5 text-sm rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors">Retry</button>
        </div>
      )}

      {!content.loading && !content.error && filtered.length === 0 && <p className="text-[var(--text-tertiary)]">No {label.toLowerCase()} found.</p>}

      {!content.loading && filtered.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((row) => (
            <ResourceCard key={rowKey(row)} row={row} columns={columns} singular={singular} refOptions={refOptions} onEdit={() => openEdit(row)} onTogglePublish={() => togglePublish(row)} onDelete={() => setDeleting(row)} />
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
        message={<p className="text-sm text-[var(--text-secondary)]">{String(deleting?.title ?? deleting?.name ?? "")} — this action cannot be undone. Related references will be cleaned up.</p>}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        loading={deleteBusy}
        variant="destructive"
      />
    </div>
  );
}

export const ProjectsRoute = <Route path="projects" element={<ProjectsPage />} />;
