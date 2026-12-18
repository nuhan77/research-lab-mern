"use client";

/**
 * Admins tab — combines admin account management with the site details
 * (formerly the standalone Settings tab). The site details form covers the
 * identity fields; every other settings field is preserved on save.
 * All data comes from the shared admin content context.
 */
import { useEffect, useState } from "react";
import { Route } from "react-router-dom";
import { motion } from "motion/react";
import { Plus, Trash2, Save } from "lucide-react";
import { useAdminContent } from "../contexts/AdminContentContext";
import type { AdminUser } from "../api/adminApi";
import { ConfirmDialog, Modal, modalInputClass, modalLabelClass, modalFieldWrapperClass } from "../components/Modal";
import { SelectDropdown } from "../components/SelectDropdown";
import { validateAdminCreateForm, validateAdminEditForm, type ValidationErrors } from "../utils/validation";

// The site details fields editable here (website / disclaimer / meta title /
// meta description are intentionally not shown; they are preserved on save).
const SITE_FIELDS: Array<{ key: string; label: string; kind: "text" | "number" }> = [
  { key: "name", label: "Name", kind: "text" },
  { key: "university", label: "University", kind: "text" },
  { key: "department", label: "Department", kind: "text" },
  { key: "pi", label: "PI", kind: "text" },
  { key: "location", label: "Location", kind: "text" },
  { key: "established", label: "Established", kind: "number" },
  { key: "email", label: "Email", kind: "text" },
  { key: "phone", label: "Phone", kind: "text" },
  { key: "address", label: "Address", kind: "text" },
];

export function AdminsPage() {
  const content = useAdminContent();
  const { admins, settings } = content;

  // ── Admin accounts ─────────────────────────────────────
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "admin" });
  const [editing, setEditing] = useState<AdminUser | null>(null);
  const [editForm, setEditForm] = useState({ name: "", role: "admin", isActive: true, password: "" });
  const [adminError, setAdminError] = useState<string | null>(null);
  const [createErrors, setCreateErrors] = useState<ValidationErrors>({});
  const [editErrors, setEditErrors] = useState<ValidationErrors>({});
  const [deletingAdmin, setDeletingAdmin] = useState<AdminUser | null>(null);
  const [adminDeleteBusy, setAdminDeleteBusy] = useState(false);

  const closeCreate = () => {
    setShowCreate(false);
    setCreateErrors({});
  };

  const closeEdit = () => {
    setEditing(null);
    setEditErrors({});
  };

  const clearCreateError = (key: string) => setCreateErrors((prev) => { const next = { ...prev }; delete next[key]; return next; });
  const clearEditError = (key: string) => setEditErrors((prev) => { const next = { ...prev }; delete next[key]; return next; });

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError(null);
    const errors = validateAdminCreateForm(form);
    if (Object.keys(errors).length > 0) { setCreateErrors(errors); return; }
    setCreateErrors({});
    try {
      await content.createAdmin({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
      });
      closeCreate();
      setForm({ name: "", email: "", password: "", role: "admin" });
    } catch (err: any) {
      setAdminError(err.message || "Create failed");
    }
  };

  const startEdit = (a: AdminUser) => {
    setEditing(a);
    setEditForm({ name: a.name, role: a.role, isActive: a.isActive ?? true, password: "" });
    setEditErrors({});
    setAdminError(null);
  };

  const saveEdit = async () => {
    if (!editing) return;
    setAdminError(null);
    const errors = validateAdminEditForm(editForm);
    if (Object.keys(errors).length > 0) { setEditErrors(errors); return; }
    setEditErrors({});
    try {
      await content.updateAdmin(editing.id, {
        name: editForm.name.trim(),
        role: editForm.role,
        isActive: editForm.isActive,
        ...(editForm.password ? { password: editForm.password } : {}),
      });
      closeEdit();
    } catch (err: any) {
      setAdminError(err.message || "Update failed");
    }
  };

  const confirmRemoveAdmin = async () => {
    if (!deletingAdmin || adminDeleteBusy) return;
    setAdminError(null);
    setAdminDeleteBusy(true);
    try {
      await content.removeAdmin(deletingAdmin.id);
      setDeletingAdmin(null);
    } catch (err: any) {
      setAdminError(err.message || "Delete failed");
    } finally {
      setAdminDeleteBusy(false);
    }
  };

  // ── Site details ───────────────────────────────────────
  const [site, setSite] = useState<Record<string, any>>({});
  const [siteSaving, setSiteSaving] = useState(false);
  const [siteError, setSiteError] = useState<string | null>(null);
  const [siteSaved, setSiteSaved] = useState(false);

  useEffect(() => {
    if (settings) setSite(settings);
  }, [settings]);

  const saveSite = async (e: React.FormEvent) => {
    e.preventDefault();
    setSiteSaving(true);
    setSiteError(null);
    setSiteSaved(false);
    try {
      // Send only the editable fields; the server preserves everything else
      // (website, disclaimer, meta tags, stats, affiliations, …).
      const payload: Record<string, unknown> = {};
      for (const f of SITE_FIELDS) {
        let v = site[f.key];
        if (f.kind === "number") v = v === "" || v === undefined ? undefined : Number(v);
        if (v !== undefined && v !== "") payload[f.key] = v;
      }
      await content.saveSettings(payload);
      setSiteSaved(true);
    } catch (err: any) {
      setSiteError(err.message || "Save failed");
    } finally {
      setSiteSaving(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* ── Admin accounts ─────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-3xl font-medium text-[var(--text-primary)]">Admins</h1>
          <button
            type="button"
            onClick={() => (showCreate ? closeCreate() : setShowCreate(true))}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white font-medium hover:opacity-90 transition"
          >
            <Plus className="w-4 h-4" /> New Admin
          </button>
        </div>

        {content.error && <p className="text-red-500 text-sm" role="alert">{content.error}</p>}
        {adminError && <p className="text-red-500 text-sm" role="alert">{adminError}</p>}

        <Modal
          isOpen={showCreate}
          onClose={closeCreate}
          title="Add admin"
          size="sm"
          footer={
            <>
              <button type="button" onClick={closeCreate} className="px-4 py-2 rounded-lg border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors">Cancel</button>
              <button type="submit" form="create-admin-form" className="px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-white font-medium hover:opacity-90 transition">Create</button>
            </>
          }
        >
          <form id="create-admin-form" onSubmit={create} noValidate className={modalFieldWrapperClass}>
            <label className="block">
              <span className={modalLabelClass}>Name</span>
              <input required placeholder="Name" value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); clearCreateError("name"); }} className={`${modalInputClass} ${createErrors.name ? "border-red-500 focus:ring-red-500" : ""}`} />
              {createErrors.name && <p className="mt-1 text-xs text-red-500">{createErrors.name}</p>}
            </label>
            <label className="block">
              <span className={modalLabelClass}>Email</span>
              <input required type="email" placeholder="Email" value={form.email} onChange={(e) => { setForm({ ...form, email: e.target.value }); clearCreateError("email"); }} className={`${modalInputClass} ${createErrors.email ? "border-red-500 focus:ring-red-500" : ""}`} />
              {createErrors.email && <p className="mt-1 text-xs text-red-500">{createErrors.email}</p>}
            </label>
            <label className="block">
              <span className={modalLabelClass}>Password (min 8)</span>
              <input required type="password" placeholder="Password (min 8)" value={form.password} onChange={(e) => { setForm({ ...form, password: e.target.value }); clearCreateError("password"); }} className={`${modalInputClass} ${createErrors.password ? "border-red-500 focus:ring-red-500" : ""}`} />
              {createErrors.password && <p className="mt-1 text-xs text-red-500">{createErrors.password}</p>}
            </label>
            <div className="block">
              <span className={modalLabelClass}>Role</span>
              <SelectDropdown
                value={form.role}
                onChange={(v) => { setForm({ ...form, role: v }); clearCreateError("role"); }}
                error={Boolean(createErrors.role)}
                ariaLabel="Role"
                options={[
                  { value: "admin", label: "admin" },
                  { value: "superadmin", label: "superadmin" },
                ]}
              />
              {createErrors.role && <p className="mt-1 text-xs text-red-500">{createErrors.role}</p>}
            </div>
          </form>
        </Modal>

        {admins.length === 0 && !content.loading && (
          <p className="text-[var(--text-tertiary)]">No admins yet.</p>
        )}

        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {admins.map((a) => (
            <motion.article
              key={a.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-[var(--text-primary)]">{a.name}</p>
                  <p className="text-sm text-[var(--text-tertiary)]">{a.email}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className={`px-2 py-0.5 text-xs rounded-full ${a.role === "superadmin" ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]" : "bg-[var(--bg-tertiary)] text-[var(--text-secondary)]"}`}>
                    {a.role}
                  </span>
                  {a.isActive === false && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-red-500/10 text-red-600">
                      Inactive
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-primary)] pt-3">
                <button type="button" onClick={() => startEdit(a)} className="px-3 py-1.5 text-sm rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors">
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAdminError(null);
                    setDeletingAdmin(a);
                  }}
                  className="p-1.5 rounded-lg text-[var(--text-tertiary)] hover:bg-red-500/10 hover:text-red-500 transition-colors"
                  aria-label={`Delete ${a.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ── Site details (formerly Settings) ───────────── */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">Site Details</h2>
          <p className="text-sm text-[var(--text-tertiary)] mt-1">
            Lab identity shown across the public site.
          </p>
        </div>

        <form onSubmit={saveSite} className="max-w-2xl rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 space-y-4">
          {content.loading && !settings && (
            <p className="text-[var(--text-tertiary)]">Loading…</p>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {SITE_FIELDS.map((f) => (
              <label
                key={f.key}
                className={`block ${f.key === "address" ? "sm:col-span-2" : ""}`}
              >
                <span className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                  {f.label}
                </span>
                <input
                  type={f.kind === "number" ? "number" : "text"}
                  value={String(site[f.key] ?? "")}
                  onChange={(e) => {
                    setSite((prev) => ({
                      ...prev,
                      [f.key]: f.kind === "number"
                        ? e.target.value === "" ? "" : Number(e.target.value)
                        : e.target.value,
                    }));
                    setSiteSaved(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
                />
              </label>
            ))}
          </div>

          {siteError && <p className="text-sm text-red-500" role="alert">{siteError}</p>}
          {siteSaved && !siteError && <p className="text-sm text-green-600">Saved.</p>}

          <div>
            <button
              type="submit"
              disabled={siteSaving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white font-medium hover:opacity-90 transition disabled:opacity-50"
            >
              <Save className="w-4 h-4" /> {siteSaving ? "Saving…" : "Save Site Details"}
            </button>
          </div>
        </form>
      </section>

      <ConfirmDialog
        isOpen={!!deletingAdmin}
        onClose={() => {
          if (!adminDeleteBusy) setDeletingAdmin(null);
        }}
        title="Delete this admin?"
        message={
          <p className="text-sm text-[var(--text-secondary)]">
            {deletingAdmin?.name} ({deletingAdmin?.email}) will lose access to the admin panel. This action cannot be undone.
          </p>
        }
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmRemoveAdmin}
        loading={adminDeleteBusy}
        variant="destructive"
      />

      {/* ── Edit admin modal ───────────────────────────── */}
      <Modal
        isOpen={!!editing}
        onClose={closeEdit}
        title="Edit admin"
        size="sm"
        footer={
          <>
            <button type="button" onClick={closeEdit} className="px-4 py-2 rounded-lg border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors">Cancel</button>
            <button type="button" onClick={saveEdit} className="px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-white font-medium hover:opacity-90 transition">Save</button>
          </>
        }
      >
        <div className={modalFieldWrapperClass}>
          <label className="block">
            <span className={modalLabelClass}>Name</span>
            <input value={editForm.name} onChange={(e) => { setEditForm({ ...editForm, name: e.target.value }); clearEditError("name"); }} className={`${modalInputClass} ${editErrors.name ? "border-red-500 focus:ring-red-500" : ""}`} />
            {editErrors.name && <p className="mt-1 text-xs text-red-500">{editErrors.name}</p>}
          </label>
          <div className="block">
            <span className={modalLabelClass}>Role</span>
            <SelectDropdown
              value={editForm.role}
              onChange={(v) => { setEditForm({ ...editForm, role: v }); clearEditError("role"); }}
              error={Boolean(editErrors.role)}
              ariaLabel="Role"
              options={[
                { value: "admin", label: "admin" },
                { value: "superadmin", label: "superadmin" },
              ]}
            />
            {editErrors.role && <p className="mt-1 text-xs text-red-500">{editErrors.role}</p>}
          </div>
          <label className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <input type="checkbox" checked={editForm.isActive} onChange={(e) => setEditForm({ ...editForm, isActive: e.target.checked })} className="w-4 h-4 accent-[var(--accent-primary)]" />
            Active
          </label>
          <label className="block">
            <span className={modalLabelClass}>New password (leave blank to keep)</span>
            <input type="password" value={editForm.password} onChange={(e) => { setEditForm({ ...editForm, password: e.target.value }); clearEditError("password"); }} className={`${modalInputClass} ${editErrors.password ? "border-red-500 focus:ring-red-500" : ""}`} />
            {editErrors.password && <p className="mt-1 text-xs text-red-500">{editErrors.password}</p>}
          </label>
          {adminError && <p className="text-sm text-red-500">{adminError}</p>}
        </div>
      </Modal>
    </div>
  );
}

export const AdminsRoute = <Route path="admins" element={<AdminsPage />} />;
