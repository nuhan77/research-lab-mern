"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Loader2, Plus, X } from "lucide-react";
import type { FieldConfig } from "../utils/fields";
import type { RefOption } from "../utils/fields";
import { ModalScrollbar, injectModalScrollbarStyles } from "./ModalScrollbar";
import { validateResourceFields } from "../utils/validation";
import { SelectDropdown } from "./SelectDropdown";
import { ImageUpload, ImageListUpload } from "./ImageUpload";
import { SubmitButton } from "./SubmitButton";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  footer?: React.ReactNode;
}

const sizeClasses = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  className = "",
  size = "md",
  footer,
}: ModalProps) {
  useEffect(() => {
    injectModalScrollbarStyles();
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        className={`
          w-full ${sizeClasses[size]}
          max-h-[90vh]
          rounded-xl
          border border-[var(--border-primary)]
          bg-[var(--bg-secondary)]
          shadow-2xl
          overflow-hidden
          flex flex-col
          ${className}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-primary)] flex-shrink-0">
          <h2 id="modal-title" className="font-serif text-xl font-medium text-[var(--text-primary)]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors"
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <ModalScrollbar maxHeight="calc(90vh - 140px)">
          <div className="px-6 py-4">{children}</div>
        </ModalScrollbar>

        {footer && (
          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-[var(--border-primary)] flex-shrink-0">
            {footer}
          </div>
        )}
      </motion.div>
    </div>
  );
}


/** Field label with a subtle required marker for validated fields. */
function FieldLabel({ field }: { field: FieldConfig }) {
  return (
    <span className={modalLabelClass}>
      {field.label}
      {field.required && (
        <span className="text-red-500" aria-hidden="true"> *</span>
      )}
    </span>
  );
}

function TagInput({
  field,
  value,
  onChange,
  error,
}: {
  field: FieldConfig;
  value: any;
  onChange: (v: string[]) => void;
  error?: string;
}) {
  const tags = Array.isArray(value) ? value : [];
  const [inputValue, setInputValue] = useState("");

  const addTag = () => {
    const tag = inputValue.trim();
    if (tag && !tags.includes(tag)) {
      onChange([...tags, tag]);
      setInputValue("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((t) => t !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <label className="block">
      <FieldLabel field={field} />
      <div className="space-y-2 mt-1">
        {tags.map((tag) => (
          <div key={tag} className="flex items-center gap-2 group">
            <span className="flex-1 px-3 py-2 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm">
              {tag}
            </span>
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="p-1.5 rounded-lg text-[var(--text-tertiary)] group-hover:bg-red-500/10 group-hover:text-red-500 transition-colors"
              aria-label={`Remove ${tag}`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={field.placeholder ?? "Type and press Enter to add"}
            className={`${modalInputClass} flex-1 ${error ? "border-red-500 focus:ring-red-500" : ""}`}
          />
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
        {tags.length === 0 && !error && <p className="text-xs text-[var(--text-tertiary)]">No items added yet. Type above and press Enter.</p>}
      </div>
    </label>
  );
}

function SearchableRefList({
  field,
  value,
  refOptions,
  onChange,
  error,
}: {
  field: FieldConfig;
  value: any;
  refOptions?: RefOption[];
  onChange: (v: string[]) => void;
  error?: string;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const selected = Array.isArray(value) ? value : [];

  const known = new Set((refOptions ?? []).map((o) => o.value));
  // Keep legacy/raw selected values visible and removable even when they are
  // not part of the reference list (e.g. external publication authors).
  const legacy = selected
    .filter((v) => !known.has(v))
    .map((v) => ({ value: v, label: `${v} (not in list)` }));
  const allOptions = [...(refOptions ?? []), ...legacy];
  const q = searchQuery.toLowerCase();
  const filteredOptions = q
    ? allOptions.filter((o) => o.label.toLowerCase().includes(q))
    : allOptions;

  const toggleItem = (itemValue: string) => {
    if (selected.includes(itemValue)) {
      onChange(selected.filter((v) => v !== itemValue));
    } else {
      onChange([...selected, itemValue]);
    }
  };

  return (
    <div>
      <FieldLabel field={field} />
      <div className="mt-1">
        <input
          type="search"
          placeholder={`Search ${field.label.toLowerCase()}…`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`${modalInputClass} mb-3`}
        />
        <div className={`max-h-60 overflow-y-auto space-y-1.5 border rounded-lg p-2 bg-[var(--bg-primary)] ${error ? "border-red-500" : "border-[var(--border-primary)]"}`}>
          {filteredOptions.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)] text-center py-4">No matching items</p>
          ) : (
            filteredOptions.map((o) => {
              const checked = selected.includes(o.value);
              return (
                <label key={o.value} className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-lg cursor-pointer hover:bg-[var(--bg-tertiary)] transition-colors">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(o.value)}
                    className="w-4 h-4 accent-[var(--accent-primary)]"
                  />
                  <span className="text-[var(--text-primary)] truncate">{o.label}</span>
                </label>
              );
            })
          )}
        </div>
        {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
        {selected.length > 0 && (
          <p className="mt-1.5 text-xs text-[var(--text-tertiary)]">{selected.length} selected</p>
        )}
      </div>
    </div>
  );
}

type ContactLinkValue = { platform: string; url: string };

function ObjectListInput({
  field,
  value,
  onChange,
  error,
}: {
  field: FieldConfig;
  value: any;
  onChange: (v: Record<string, any>[]) => void;
  error?: string;
}) {
  const items: Record<string, any>[] = Array.isArray(value) ? value : [];
  const subFields = field.objectListFields ?? [];

  const addItem = () => {
    const empty: Record<string, any> = {};
    for (const sf of subFields) empty[sf.key] = sf.type === "boolean" ? sf.uncheckedValue ?? "" : "";
    onChange([...items, empty]);
  };

  const updateItem = (index: number, key: string, next: any) => {
    onChange(items.map((item, i) => (i === index ? { ...item, [key]: next } : item)));
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const addLabel = field.addItemLabel ?? `Add ${field.label.replace(/s$/, "")}`;

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <FieldLabel field={field} />
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          {addLabel}
        </button>
      </div>

      <div className={`space-y-3 ${error ? "rounded-lg border border-red-500 p-2" : ""}`}>
        {items.length === 0 ? (
          <p className="text-sm text-[var(--text-tertiary)] py-2">
            {field.emptyItemLabel ?? `No ${field.label.toLowerCase()} added yet.`}
          </p>
        ) : (
          items.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-3"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
                  {field.label.replace(/s$/, "")} {index + 1}
                </p>
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="p-1.5 rounded-lg text-[var(--text-tertiary)] hover:bg-red-500/10 hover:text-red-500 transition-colors shrink-0"
                  aria-label={`Remove ${field.label.replace(/s$/, "").toLowerCase()} ${index + 1}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {subFields.map((sf) => {
                  if (sf.type === "boolean") {
                    const checked = item?.[sf.key] === (sf.checkedValue ?? "true");
                    return (
                      <label
                        key={sf.key}
                        className="sm:col-span-2 flex items-center gap-2.5 cursor-pointer select-none rounded-lg border border-[var(--border-primary)] px-3 py-2.5 hover:bg-[var(--bg-tertiary)] transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            updateItem(index, sf.key, e.target.checked ? sf.checkedValue ?? "true" : sf.uncheckedValue ?? "")
                          }
                          className="w-4 h-4 accent-[var(--accent-primary)]"
                        />
                        <span className="text-sm text-[var(--text-primary)]">{sf.label}</span>
                      </label>
                    );
                  }
                  const val = item?.[sf.key] ?? "";
                  const isFull = sf.width === "full";
                  return (
                    <label key={sf.key} className={isFull ? "sm:col-span-2 block" : "block"}>
                      <span className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                        {sf.label}
                        {sf.required && <span className="text-red-500" aria-hidden="true"> *</span>}
                      </span>
                      <input
                        type={sf.type === "number" ? "number" : "text"}
                        value={val}
                        placeholder={sf.placeholder}
                        onChange={(e) => {
                          const raw = e.target.value;
                          updateItem(index, sf.key, sf.type === "number" ? (raw === "" ? "" : Number(raw)) : raw);
                        }}
                        className={modalInputClass}
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function ContactLinksInput({
  field,
  value,
  onChange,
  error,
}: {
  field: FieldConfig;
  value: any;
  onChange: (v: ContactLinkValue[]) => void;
  error?: string;
}) {
  const links: ContactLinkValue[] = Array.isArray(value) ? value : [];
  const platforms = field.contactPlatforms ?? [];
  const selectedPlatforms = new Set(links.map((l) => l.platform).filter(Boolean));

  const addLink = () => {
    const firstAvailable = platforms.find((p) => !selectedPlatforms.has(p.value));
    onChange([...links, { platform: firstAvailable?.value ?? "", url: "" }]);
  };

  const updateLink = (index: number, patch: Partial<ContactLinkValue>) => {
    onChange(links.map((l, i) => (i === index ? { ...l, ...patch } : l)));
  };

  const removeLink = (index: number) => {
    onChange(links.filter((_, i) => i !== index));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <FieldLabel field={field} />
        <button
          type="button"
          onClick={addLink}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </button>
      </div>

      <div className={`space-y-2 ${error ? "rounded-lg border border-red-500 p-2" : ""}`}>
        {links.length === 0 ? (
          <p className="text-sm text-[var(--text-tertiary)] py-2">
            No contact links added yet.
          </p>
        ) : (
          links.map((link, index) => {
            const platform = platforms.find((p) => p.value === link.platform);
            return (
              <div key={`${link.platform}-${index}`} className="flex items-center gap-2">
                <SelectDropdown
                  value={link.platform}
                  onChange={(v) => updateLink(index, { platform: v })}
                  className="!w-44 shrink-0"
                  ariaLabel={`Contact platform ${index + 1}`}
                  placeholder="Select platform..."
                  options={platforms.map((p) => ({
                    value: p.value,
                    label: p.label,
                    disabled: selectedPlatforms.has(p.value) && p.value !== link.platform,
                  }))}
                />
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => updateLink(index, { url: e.target.value })}
                  placeholder={platform?.placeholder ?? "https://..."}
                  className={`${modalInputClass} flex-1`}
                  aria-label={`${platform?.label ?? "Contact"} URL`}
                />
                <button
                  type="button"
                  onClick={() => removeLink(index)}
                  className="p-2 rounded-lg text-[var(--text-tertiary)] hover:bg-red-500/10 hover:text-red-500 transition-colors shrink-0"
                  aria-label={`Remove ${platform?.label ?? "contact link"}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            );
          })
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function FieldInput({
  field,
  value,
  options,
  refOptions,
  onChange,
  error,
  onBusyChange,
}: {
  field: FieldConfig;
  value: any;
  options?: RefOption[];
  refOptions?: RefOption[];
  onChange: (v: any) => void;
  error?: string;
  onBusyChange?: (busy: boolean) => void;
}) {
  const baseInputClass = modalInputClass;
  const baseTextareaClass = modalTextareaClass;
  const baseLabelClass = modalLabelClass;
  const rows = field.rows ?? 4;
  const [expanded, setExpanded] = useState(false);

  switch (field.kind) {
    case "text":
      return (
        <label className="block">
          <FieldLabel field={field} />
          <input
            type="text"
            value={String(value ?? "")}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
            className={`${baseInputClass} ${error ? "border-red-500 focus:ring-red-500" : ""}`}
          />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </label>
      );
    case "date":
      return (
        <label className="block">
          <FieldLabel field={field} />
          <input type="date" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className={`${baseInputClass} ${error ? "border-red-500 focus:ring-red-500" : ""}`} />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </label>
      );
    case "tags":
      return (
        <label className="block">
          <span className={baseLabelClass}>
            {field.label}
            {field.required && <span className="text-red-500" aria-hidden="true"> *</span>}{" "}
            <span className="font-normal text-[var(--text-tertiary)]">(comma-separated)</span>
          </span>
          <input type="text" value={Array.isArray(value) ? value.join(", ") : String(value ?? "")} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder ?? "comma, separated"} className={`${baseInputClass} ${error ? "border-red-500 focus:ring-red-500" : ""}`} />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </label>
      );
    case "tagInput":
      return <TagInput field={field} value={value} onChange={onChange} error={error} />;
    case "textarea": {
      const isExpandable = field.expandable ?? false;
      return (
        <label className="block">
          <div className="flex items-center justify-between mb-1">
            <FieldLabel field={field} />
            {isExpandable && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="text-xs text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors"
              >
                {expanded ? "Collapse" : "Expand"}
              </button>
            )}
          </div>
          <textarea
            value={String(value ?? "")}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
            rows={expanded ? rows * 2 : rows}
            className={`${baseTextareaClass} ${error ? "border-red-500 focus:ring-red-500" : ""}`}
            style={{ transition: "rows 0.2s ease" }}
          />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </label>
      );
    }
    case "number":
    case "ordering":
      return (
        <label className="block">
          <FieldLabel field={field} />
          <input
            type="number"
            value={value === "" || value === undefined ? "" : Number(value)}
            onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
            className={`${baseInputClass} ${error ? "border-red-500 focus:ring-red-500" : ""}`}
          />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </label>
      );
    case "boolean":
      return (
        <label className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 accent-[var(--accent-primary)]" />
          {field.label}
        </label>
      );
    case "select":
      return (
        <div className="block">
          <FieldLabel field={field} />
          <SelectDropdown
            value={String(value ?? "")}
            onChange={(v) => onChange(v)}
            error={Boolean(error)}
            placeholder={field.placeholder ?? `Select ${field.label.toLowerCase()}...`}
            options={(options ?? []).map((o) => ({ value: o.value, label: o.label }))}
          />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>
      );
    case "ref": {
      if (!refOptions || refOptions.length === 0) {
        return <p className="text-sm text-[var(--text-tertiary)]">{field.label}: no options</p>;
      }
      return (
        <div className="block">
          <FieldLabel field={field} />
          <SelectDropdown
            value={String(value ?? "")}
            onChange={(v) => onChange(v)}
            error={Boolean(error)}
            placeholder={field.placeholder ?? `Select ${field.label.toLowerCase()}...`}
            options={refOptions.map((o) => ({ value: o.value, label: o.label }))}
          />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>
      );
    }
    case "refList": {
      if (!refOptions || refOptions.length === 0) {
        return <p className="text-sm text-[var(--text-tertiary)]">{field.label}: no options</p>;
      }
      return (
        <div>
          <FieldLabel field={field} />
          <div className={`flex flex-wrap gap-2 ${error ? "rounded-lg border border-red-500 p-2" : ""}`}>
            {refOptions.map((o) => {
              const checked = Array.isArray(value) && value.includes(o.value);
              return (
                <label key={o.value} className="flex items-center gap-1.5 px-2 py-1 text-xs rounded-lg border border-[var(--border-primary)] cursor-pointer text-[var(--text-secondary)]">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) =>
                      onChange(e.target.checked ? [...(Array.isArray(value) ? value : []), o.value] : (Array.isArray(value) ? value : []).filter((x) => x !== o.value))
                    }
                    className="w-3 h-3"
                  />
                  {o.label}
                </label>
              );
            })}
          </div>
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>
      );
    }
    case "searchableRefList":
      return <SearchableRefList field={field} value={value} refOptions={refOptions} onChange={onChange} error={error} />;
    case "contactLinks":
      return <ContactLinksInput field={field} value={value} onChange={onChange} error={error} />;
    case "objectList":
      return <ObjectListInput field={field} value={value} onChange={onChange} error={error} />;
    case "image":
      return (
        <div className="block">
          <FieldLabel field={field} />
          <ImageUpload
            value={String(value ?? "")}
            onChange={onChange}
            scope={field.uploadScope ?? "home"}
            error={error}
            onBusyChange={onBusyChange}
          />
        </div>
      );
    case "imageList":
      return (
        <div className="block">
          <FieldLabel field={field} />
          <ImageListUpload
            value={Array.isArray(value) ? value : []}
            onChange={onChange}
            scope={field.uploadScope ?? "project-gallery"}
            error={error}
            onBusyChange={onBusyChange}
          />
        </div>
      );
    default:
      return null;
  }
}

export interface ResourceFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  fields: FieldConfig[];
  form: Record<string, any>;
  setForm: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  refOptions?: Record<string, RefOption[]>;
  editing: boolean;
  total: number;
  onSave: () => Promise<void>;
  submitLabel: string;
  savingLabel?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function ResourceFormModal({
  isOpen,
  onClose,
  title,
  fields,
  form,
  setForm,
  refOptions = {},
  editing,
  total,
  onSave,
  submitLabel,
  savingLabel = "Saving...",
  size = "lg",
}: ResourceFormModalProps) {
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busyFields, setBusyFields] = useState<Record<string, boolean>>({});
  const uploading = Object.values(busyFields).some(Boolean);

  useEffect(() => {
    if (!isOpen) return;
    setSaving(false);
    setSaveSuccess(false);
    setFieldErrors({});
    setFormError(null);
    setBusyFields({});
  }, [isOpen]);

  if (!isOpen) return null;

  // Resolve labels that depend on other form values (e.g. publication venue
  // label changes with the selected publication type).
  const resolvedFields = fields.map((f) =>
    f.dynamicLabel ? { ...f, label: f.dynamicLabel(form) } : f
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || saveSuccess) return;
    setFormError(null);
    setSaveSuccess(false);

    if (uploading) {
      setFormError("Please wait for the image upload to finish.");
      return;
    }

    const errors = validateResourceFields(resolvedFields, form, editing, total);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSaving(true);
    try {
      await onSave();
      setSaveSuccess(true);
      setSaving(false);
      await new Promise((resolve) => window.setTimeout(resolve, 1000));
      onClose();
    } catch (err: any) {
      // Map backend field-level validation details (path + message) onto inputs.
      const details = Array.isArray(err?.details) ? err.details : [];
      const serverErrors: Record<string, string> = {};
      for (const d of details) {
        const path = typeof d?.path === "string" ? d.path.split(".")[0] : "";
        if (path && typeof d?.message === "string" && !serverErrors[path]) {
          serverErrors[path] = d.message;
        }
      }
      if (Object.keys(serverErrors).length > 0) setFieldErrors(serverErrors);
      setFormError(err?.message || "Save failed");
      setSaving(false);
    }
  };

  const setField = (key: string, value: any) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size={size}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors"
          >
            Cancel
          </button>
          <SubmitButton
            form="resource-form"
            saving={saving || uploading}
            disabled={saving || uploading || saveSuccess}
            success={saveSuccess}
            idleLabel={uploading ? "Uploading…" : submitLabel}
            savingLabel={uploading ? "Uploading…" : savingLabel}
          />
        </>
      }
    >
      <form id="resource-form" onSubmit={submit} noValidate className={modalFieldWrapperClass}>
        {resolvedFields.map((f) => (
          <FieldInput
            key={f.key}
            field={f}
            value={form[f.key]}
            options={f.options ? f.options.map((o) => ({ value: o, label: o })) : undefined}
            refOptions={f.refModel ? (refOptions[f.refModel] ?? []) : undefined}
            onChange={(v) => setField(f.key, v)}
            error={fieldErrors[f.key]}
            onBusyChange={
              f.kind === "image" || f.kind === "imageList"
                ? (busy) =>
                    setBusyFields((prev) => {
                      if (Boolean(prev[f.key]) === busy) return prev;
                      return { ...prev, [f.key]: busy };
                    })
                : undefined
            }
          />
        ))}
        {formError && <p className="text-sm text-red-500" role="alert">{formError}</p>}
      </form>
    </Modal>
  );
}

export function ConfirmDialog({
  isOpen,
  onClose,
  title,
  message,
  confirmText = "Delete",
  cancelText = "Cancel",
  loadingText = "Deleting…",
  onConfirm,
  loading = false,
  variant = "destructive",
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  loadingText?: string;
  onConfirm: () => void;
  loading?: boolean;
  variant?: "destructive" | "primary";
}) {
  useEffect(() => {
    injectModalScrollbarStyles();
  }, []);

  if (!isOpen) return null;

  const close = () => {
    if (!loading) onClose();
  };

  const confirmClass =
    variant === "destructive"
      ? "px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-red-600"
      : "px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-white font-medium hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:opacity-100";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={close}>
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        role="dialog"
        aria-modal="true"
        aria-busy={loading}
        className="max-w-md w-full rounded-xl border-[var(--border-primary)] bg-[var(--bg-secondary)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[var(--border-primary)]">
          <h2 className="font-serif text-xl font-medium text-[var(--text-primary)]">{title}</h2>
        </div>
        <div className="px-6 py-4">{message}</div>
        <div className="flex justify-end gap-2 px-6 py-4 border-t border-[var(--border-primary)]">
          <button
            type="button"
            onClick={close}
            disabled={loading}
            className="px-4 py-2 rounded-lg border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            aria-busy={loading}
            className={`${confirmClass} inline-flex items-center justify-center gap-2 min-w-[7.5rem]`}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                {loadingText}
              </>
            ) : (
              confirmText
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Input field styles for modals - sharper corners, consistent padding
 */
export const modalInputClass =
  "w-full px-3 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-colors";

export const modalTextareaClass =
  "w-full px-3 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-colors resize-y";

export const modalSelectClass =
  "w-full px-3 py-2.5 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-colors";

export const modalLabelClass =
  "block text-sm font-medium text-[var(--text-secondary)] mb-1.5";

export const modalFieldWrapperClass = "space-y-4";