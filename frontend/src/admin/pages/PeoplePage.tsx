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

const resource = "people";
const label = "People";
const singular = "Person";

const CONTACT_PLATFORMS = [
  { value: "googleScholar", label: "Google Scholar", placeholder: "https://scholar.google.com/..." },
  { value: "orcid", label: "ORCID", placeholder: "0000-0000-0000-0000 or https://orcid.org/..." },
  { value: "researchGate", label: "ResearchGate", placeholder: "https://www.researchgate.net/profile/..." },
  { value: "linkedin", label: "LinkedIn", placeholder: "https://www.linkedin.com/in/..." },
  { value: "github", label: "GitHub", placeholder: "https://github.com/..." },
  { value: "website", label: "Personal Website", placeholder: "https://..." },
  { value: "facebook", label: "Facebook", placeholder: "https://facebook.com/..." },
  { value: "instagram", label: "Instagram", placeholder: "https://instagram.com/..." },
  { value: "youtube", label: "YouTube", placeholder: "https://youtube.com/..." },
  { value: "whatsapp", label: "WhatsApp", placeholder: "https://wa.me/..." },
  { value: "telegram", label: "Telegram", placeholder: "https://t.me/..." },
] as const;

const CONTACT_KEYS = CONTACT_PLATFORMS.map((p) => p.value);

type ContactLinkValue = { platform: string; url: string };

function contactLinksFromRow(row: AdminRow | null): ContactLinkValue[] {
  if (!row) return [];
  const links: ContactLinkValue[] = [];
  for (const key of CONTACT_KEYS) {
    const url = String((row as any)[key] ?? "").trim();
    if (url) links.push({ platform: key, url });
  }
  return links;
}

function applyContactLinksToBody(body: Record<string, any>, form: AdminForm) {
  const links = Array.isArray(form.contactLinks) ? (form.contactLinks as ContactLinkValue[]) : [];
  // Clear all known platforms, then set the ones present.
  for (const key of CONTACT_KEYS) body[key] = "";
  for (const link of links) {
    const platform = String(link?.platform ?? "").trim();
    const url = String(link?.url ?? "").trim();
    if (!platform || !url) continue;
    if ((CONTACT_KEYS as readonly string[]).includes(platform)) {
      body[platform] = url;
    }
  }
  delete body.contactLinks;
}

const fields: FieldConfig[] = [
  { key: "ordering", label: "Order", kind: "number", required: true },
  { key: "name", label: "Name", kind: "text", required: true, placeholder: "Full name" },
  {
    key: "category",
    label: "Category",
    kind: "select",
    options: [
      "Principal Investigator",
      "Faculty Members",
      "Research Scientists",
      "Master's Students",
      "Hons Students",
      "Research Assistants",
      "Alumni",
    ],
    required: true,
    placeholder: "Select category…",
  },
  { key: "position", label: "Position", kind: "text", required: true, placeholder: "e.g. Associate Professor" },
  {
    key: "biography",
    label: "Biography",
    kind: "textarea",
    required: true,
    rows: 8,
    expandable: true,
    placeholder: "Short academic biography…",
  },
  { key: "email", label: "Email", kind: "text", placeholder: "name@example.com" },
  { key: "phone", label: "Phone Number", kind: "text", placeholder: "+880-..." },
  {
    key: "contactLinks",
    label: "Contact Information",
    kind: "contactLinks",
    contactPlatforms: CONTACT_PLATFORMS.map((p) => ({ ...p })),
  },
  { key: "image", label: "Image", kind: "image", uploadScope: "people" },
  { key: "joinedDate", label: "Joined Date", kind: "date" },
  { key: "researchInterests", label: "Research Interests", kind: "tagInput", placeholder: "Type and press Enter to add" },
  { key: "awards", label: "Awards", kind: "tagInput", placeholder: "Type and press Enter to add" },
  {
    key: "education",
    label: "Education",
    kind: "objectList",
    addItemLabel: "Add Education",
    emptyItemLabel: "No education entries added yet.",
    objectListFields: [
      { key: "degree", label: "Degree", placeholder: "e.g. Ph.D. in Electrical and Electronic Engineering", required: true, width: "full" },
      { key: "institution", label: "Institution", placeholder: "e.g. Bangladesh University of Engineering and Technology", required: true, width: "full" },
      { key: "year", label: "Year", placeholder: "e.g. 2024", type: "number", required: true },
      { key: "status", label: "Expected", type: "boolean", checkedValue: "Expected" },
    ],
  },
  {
    key: "experience",
    label: "Professional Experience",
    kind: "objectList",
    addItemLabel: "Add Experience",
    emptyItemLabel: "No professional experience added yet.",
    objectListFields: [
      { key: "role", label: "Role / Position", placeholder: "e.g. Associate Professor", required: true, width: "full" },
      { key: "institution", label: "Institution / Organization", placeholder: "e.g. Islamic University, Kushtia", required: true },
      { key: "period", label: "Period", placeholder: "e.g. 2019 – Present", required: true },
    ],
  },
  { key: "featured", label: "Featured", kind: "boolean" },
];

const columns: ColumnConfig[] = [
  { key: "position", label: "Position" },
  { key: "category", label: "Category" },
];

export function PeoplePage() {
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
    setEditing(null);
    setForm({
      ...initialForm(resource, fields, null, refOptions),
      ordering: String(allRows.length + 1),
      contactLinks: [],
    });
    setModalOpen(true);
  };

  const openEdit = (row: AdminRow) => {
    setEditing(row);
    setForm({
      ...initialForm(resource, fields, row, refOptions),
      contactLinks: contactLinksFromRow(row),
    });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const body = buildBody(fields, form);
    applyContactLinksToBody(body, form);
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
              avatarSrc={String(row.image ?? "")}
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

export const PeopleRoute = <Route path="people" element={<PeoplePage />} />;
