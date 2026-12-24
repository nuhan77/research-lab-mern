"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Route } from "react-router-dom";
import { SearchBar } from "@/components/filters";
import type { AdminRow } from "../api/adminApi";
import { ConfirmDialog, ResourceFormModal } from "../components/Modal";
import { ResourceCard } from "../components/ResourceCard";
import { rowKey, useAdminContent } from "../contexts/AdminContentContext";
import type { ColumnConfig, FieldConfig } from "../utils/fields";
import { buildBody, initialForm, type AdminForm } from "../utils/form";

const resource = "research-areas";
const label = "Research Areas";
const singular = "Research Area";

const fields: FieldConfig[] = [
  { key: "ordering", label: "Order", kind: "number", required: true },
  { key: "name", label: "Name", kind: "text", required: true },
  { key: "shortDescription", label: "Short Description", kind: "textarea", rows: 4, required: true },
  { key: "description", label: "Description", kind: "textarea", rows: 8, expandable: true, required: true },
  { key: "researchObjectives", label: "Research Objectives", kind: "tagInput", required: true, minItems: 1 },
  { key: "problemsAddressed", label: "Problems Addressed", kind: "tagInput", required: true, minItems: 1 },
  { key: "relatedPublications", label: "Related Publications", kind: "searchableRefList", refModel: "publications" },
  { key: "relatedProjects", label: "Related Projects", kind: "searchableRefList", refModel: "projects" },
  { key: "featured", label: "Featured", kind: "boolean" },
];

const columns: ColumnConfig[] = [
  { key: "shortDescription", label: "Description", clamp: true },
  { key: "publicationsCount", label: "Publications" },
  { key: "projectsCount", label: "Projects" },
];

export function ResearchAreasPage() {
  const content = useAdminContent();
  const allRows = content.rowsFor(resource);
  const refOptions = content.refOptions;

  const [query, setQuery] = useState("");
  const [featured, setFeatured] = useState("All");
  const [sort, setSort] = useState<"order" | "name-asc" | "name-desc">("order");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminRow | null>(null);
  const [form, setForm] = useState<AdminForm>({});
  const [deleting, setDeleting] = useState<AdminRow | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const filters = [
    {
      id: "featured",
      label: "Featured",
      value: featured,
      defaultValue: "All",
      description: "Show only featured research areas.",
      options: [
        { label: "All Areas", value: "All" },
        { label: "Featured only", value: "featured" },
      ],
      onChange: setFeatured,
    },
    {
      id: "sort",
      label: "Sort results",
      value: sort,
      defaultValue: "order",
      description: "Choose how research areas are ordered.",
      options: [
        { label: "Default order", value: "order" },
        { label: "Name — Ascending (A–Z)", value: "name-asc" },
        { label: "Name — Descending (Z–A)", value: "name-desc" },
      ],
      onChange: (value: string) =>
        setSort(value as "order" | "name-asc" | "name-desc"),
    },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = allRows.filter((row) => {
      const matchesFeatured =
        featured === "All" || Boolean(row.featured);
      const matchesSearch =
        q === "" ||
        String(row.name ?? "").toLowerCase().includes(q) ||
        String(row.shortDescription ?? "").toLowerCase().includes(q) ||
        String(row.description ?? "").toLowerCase().includes(q);
      return matchesFeatured && matchesSearch;
    });

    return [...out].sort((a, b) => {
      const orderingA = Number(a.ordering ?? 0);
      const orderingB = Number(b.ordering ?? 0);
      const nameA = String(a.name ?? "");
      const nameB = String(b.name ?? "");

      switch (sort) {
        case "name-asc":
          return nameA.localeCompare(nameB);
        case "name-desc":
          return nameB.localeCompare(nameA);
        default:
          return orderingA - orderingB || nameA.localeCompare(nameB);
      }
    });
  }, [allRows, featured, query, sort]);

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
    if (editing) await content.updateResource(resource, rowKey(editing), body);
    else await content.createResource(resource, body);
  };

  const togglePublish = async (row: AdminRow) => {
    try { await content.setResourcePublished(resource, rowKey(row), !row.isPublished); } catch (e: any) { alert(e.message || "Publish toggle failed"); }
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
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search research areas by name or description..."
          label="Search research areas"
          className="w-full md:w-[560px]"
          filters={filters}
        />
        <button type="button" onClick={openCreate} className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 font-medium text-white transition hover:opacity-90"><Plus className="h-4 w-4" /> New {label}</button>
      </div>

      {content.loading && <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-40 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] animate-pulse" />)}</div>}
      {content.error && !content.loading && <div className="flex items-center justify-between rounded-2xl border border-red-500/30 bg-red-500/5 p-4" role="alert"><p className="text-sm text-red-500">{content.error}</p><button type="button" onClick={() => content.reload(resource)} className="px-3 py-1.5 text-sm rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors">Retry</button></div>}
      {!content.loading && !content.error && filtered.length === 0 && <p className="text-[var(--text-tertiary)]">No {label.toLowerCase()} found.</p>}
      {!content.loading && filtered.length > 0 && <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{filtered.map((row) => <ResourceCard key={rowKey(row)} row={row} columns={columns} singular={singular} refOptions={refOptions} onEdit={() => openEdit(row)} onTogglePublish={() => togglePublish(row)} onDelete={() => setDeleting(row)} />)}</div>}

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
        submitLabel={editing ? "Save Changes" : "Add Area"}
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

export const ResearchAreasRoute = <Route path="research-areas" element={<ResearchAreasPage />} />;
