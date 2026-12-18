"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Route } from "react-router-dom";
import type { AdminRow } from "../api/adminApi";
import { ConfirmDialog, ResourceFormModal } from "../components/Modal";
import { ResourceCard } from "../components/ResourceCard";
import { rowKey, useAdminContent } from "../contexts/AdminContentContext";
import type { ColumnConfig, FieldConfig, RefOption } from "../utils/fields";
import { buildBody, initialForm, type AdminForm } from "../utils/form";
import { publicationTypes } from "@/data/publications";

const resource = "publications";
const label = "Publications";
const singular = "Publication";

const DOI_PATTERN = /^10\.\d{4,9}\/\S+$/;
const URL_PATTERN = /^https?:\/\/\S+$/i;

/** Venue field label follows the selected publication type. */
const VENUE_LABELS: Record<string, string> = {
  "Journal Article": "Journal Name",
  "Conference Paper": "Conference Name",
  "Conference Proceedings": "Conference Name",
  "Book Chapter": "Book Name",
  Patent: "Patent Name",
  "Technical Report": "Report Name",
  Thesis: "Thesis Name",
};

const fields: FieldConfig[] = [
  { key: "ordering", label: "Order", kind: "number", required: true },
  {
    key: "title",
    label: "Title",
    kind: "text",
    required: true,
    placeholder: "e.g. Semantic Navigation with Vision-Language Models",
  },
  {
    key: "type",
    label: "Type",
    kind: "select",
    options: [...publicationTypes],
    required: true,
    placeholder: "Select publication type…",
  },
  {
    key: "journal",
    label: "Journal Name",
    kind: "text",
    required: true,
    placeholder: "e.g. IEEE Transactions on Robotics",
    dynamicLabel: (form) => VENUE_LABELS[String(form.type ?? "").trim()] ?? "Journal Name",
  },
  { key: "year", label: "Year", kind: "number", required: true, min: 1900, max: 2100 },
  {
    key: "researchArea",
    label: "Research Area",
    kind: "ref",
    refModel: "areas",
    required: true,
    placeholder: "Select research area…",
  },
  {
    key: "projectId",
    label: "Project",
    kind: "ref",
    refModel: "projects",
    required: true,
    placeholder: "Select project…",
  },
  {
    key: "abstract",
    label: "Abstract",
    kind: "textarea",
    required: true,
    rows: 6,
    expandable: true,
    placeholder: "Summary of the publication…",
  },
  {
    key: "authors",
    label: "Authors",
    kind: "searchableRefList",
    refModel: "people",
    required: true,
    minItems: 1,
  },
  { key: "volume", label: "Volume", kind: "text", placeholder: "e.g. 40" },
  { key: "issue", label: "Issue", kind: "text", placeholder: "e.g. 3" },
  { key: "pages", label: "Pages", kind: "text", placeholder: "e.g. 1234-1251" },
  {
    key: "doi",
    label: "DOI",
    kind: "text",
    placeholder: "e.g. 10.1109/TRO.2024.123456",
    pattern: DOI_PATTERN,
    patternMessage: "Enter a valid DOI (e.g. 10.1109/TRO.2024.123456).",
  },
  {
    key: "additionalInformation",
    label: "Additional Information",
    kind: "text",
    placeholder: "e.g. Invited paper, Best Paper Award",
  },
  { key: "pdfAvailable", label: "PDF Available", kind: "boolean" },
  {
    key: "pdfUrl",
    label: "PDF URL",
    kind: "text",
    placeholder: "https://example.com/paper.pdf",
    pattern: URL_PATTERN,
    patternMessage: "Enter a valid http(s) URL.",
  },
  {
    key: "documentUrl",
    label: "Document URL",
    kind: "text",
    placeholder: "https://example.com/document",
    pattern: URL_PATTERN,
    patternMessage: "Enter a valid http(s) URL.",
  },
  { key: "featured", label: "Featured", kind: "boolean" },
];

/** Strip common honorifics so abbreviated author names can be matched. */
function personNameParts(label: string): string[] {
  return label
    .replace(/^(Dr|Prof|Mr|Mrs|Ms|Engr)\.?\s+/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

/** Resolve an existing author string ("J. Uddin") to a person slug. */
function personIdForAuthor(authorName: string, people: RefOption[]): string | undefined {
  const name = authorName.trim();
  if (!name) return undefined;

  const exact = people.find(
    (p) => p.label.trim().toLowerCase() === name.toLowerCase()
  );
  if (exact) return exact.value;

  const parts = name.replace(/\./g, "").split(/\s+/).filter(Boolean);
  if (parts.length < 2) return undefined;

  const authorSurname = parts[parts.length - 1].toLowerCase();
  const authorInitials = parts.slice(0, -1).map((p) => p.charAt(0).toLowerCase());

  const matches = people.filter((p) => {
    const personParts = personNameParts(p.label);
    if (personParts.length < 2) return false;
    if (personParts[personParts.length - 1].toLowerCase() !== authorSurname) {
      return false;
    }
    const personInitials = personParts
      .slice(0, -1)
      .map((part) => part.charAt(0).toLowerCase());
    return authorInitials.every((initial) => personInitials.includes(initial));
  });

  return matches.length === 1 ? matches[0].value : undefined;
}

const columns: ColumnConfig[] = [
  { key: "journal", label: "Journal" },
  { key: "year", label: "Year" },
  { key: "type", label: "Type" },
];

export function PublicationsPage() {
  const content = useAdminContent();
  const allRows = content.rowsFor(resource);
  const refOptions = content.refOptions;

  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminRow | null>(null);
  const [form, setForm] = useState<AdminForm>({});
  const [deleting, setDeleting] = useState<AdminRow | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  // Related publications are derived on the frontend from shared project.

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
    setEditing(null);
    setForm({ ...initialForm(resource, fields, null, refOptions), ordering: String(allRows.length + 1) });
    setModalOpen(true);
  };

  const openEdit = (row: AdminRow) => {
    const next = initialForm(resource, fields, row, refOptions);
    const people = refOptions.people ?? [];
    // Existing rows store author names; map them back to person checkboxes.
    next.authors = (Array.isArray(row.authors) ? row.authors : []).map(
      (name: unknown) =>
        personIdForAuthor(String(name ?? ""), people) ?? String(name ?? "")
    );
    setEditing(row);
    setForm(next);
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const body = buildBody(fields, form);
    const people = refOptions.people ?? [];
    const authorValues: string[] = Array.isArray(form.authors) ? form.authors : [];
    body.authors = [
      ...new Set(
        authorValues
          .map((value) => people.find((o) => o.value === value)?.label ?? value)
          .map((name) => String(name).trim())
          .filter(Boolean)
      ),
    ];
    // Related publications are derived on the frontend from project membership.
    body.relatedPublications = [];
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
          <input type="search" placeholder={`Search ${label.toLowerCase()}…`} value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9 pr-3 py-2 w-64 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]" />
        </div>
        <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white font-medium hover:opacity-90 transition"><Plus className="w-4 h-4" /> New {singular}</button>
      </div>

      {content.loading && <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-40 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] animate-pulse" />)}</div>}

      {content.error && !content.loading && <div className="flex items-center justify-between rounded-2xl border border-red-500/30 bg-red-500/5 p-4" role="alert"><p className="text-sm text-red-500">{content.error}</p><button type="button" onClick={() => content.reload(resource)} className="px-3 py-1.5 text-sm rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors">Retry</button></div>}

      {!content.loading && !content.error && filtered.length === 0 && <p className="text-[var(--text-tertiary)]">No {label.toLowerCase()} found.</p>}

      {!content.loading && filtered.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((row) => <ResourceCard key={rowKey(row)} row={row} columns={columns} singular={singular} refOptions={refOptions} onEdit={() => openEdit(row)} onTogglePublish={() => togglePublish(row)} onDelete={() => setDeleting(row)} />)}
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

export const PublicationsRoute = <Route path="publications" element={<PublicationsPage />} />;
