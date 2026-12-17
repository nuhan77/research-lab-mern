"use client";

import type { FieldConfig } from "./fields";

export type ValidationErrors = Record<string, string>;

/** Validate a resource form before any context API call is made. */
export function validateResourceFields(
  fields: FieldConfig[],
  form: Record<string, any>,
  editing: boolean,
  total: number,
): ValidationErrors {
  const errors: ValidationErrors = {};

  for (const f of fields) {
    const v = form[f.key];

    if (f.key === "ordering") {
      const maxAllowed = editing ? total : total + 1;
      const minAllowed = 1;
      const isEmpty = v === "" || v === undefined || v === null;
      const orderVal = isEmpty ? NaN : Number(v);

      if (isEmpty) {
        errors[f.key] = `Order is required. Choose a number between ${minAllowed} and ${maxAllowed}.`;
      } else if (!Number.isFinite(orderVal)) {
        errors[f.key] = `Order must be a valid number.`;
      } else if (!Number.isInteger(orderVal)) {
        errors[f.key] = `Order must be a whole number.`;
      } else if (orderVal < minAllowed) {
        errors[f.key] = `Order must be at least ${minAllowed}.`;
      } else if (orderVal > maxAllowed) {
        errors[f.key] = `Order must be between ${minAllowed} and ${maxAllowed}.`;
      }
      continue;
    }

    // Contact links: array of { platform, url }.
    if (f.kind === "contactLinks") {
      const arr = Array.isArray(v) ? v : [];
      const filled = arr.filter((x: any) => String(x?.platform ?? "").trim() || String(x?.url ?? "").trim());
      if (f.required && filled.length === 0) {
        errors[f.key] = `${f.label} is required.`;
        continue;
      }
      for (const item of filled) {
        const platform = String(item?.platform ?? "").trim();
        const url = String(item?.url ?? "").trim();
        if (!platform) {
          errors[f.key] = `Select a platform for each contact link.`;
          break;
        }
        if (!url) {
          errors[f.key] = `Enter a URL/value for each contact link.`;
          break;
        }
        if (platform !== "orcid" && !/^https?:\/\//i.test(url)) {
          errors[f.key] = `Contact link URLs must start with http:// or https://.`;
          break;
        }
      }
      if (errors[f.key]) continue;
      const custom = f.validate?.(filled, form);
      if (custom) errors[f.key] = custom;
      continue;
    }

    // Object lists (education/experience-like rows).
    if (f.kind === "objectList") {
      const arr = Array.isArray(v) ? v : [];
      const sub = f.objectListFields ?? [];
      const filled = arr.filter((item: any) =>
        sub.some((sf) => {
          const val = item?.[sf.key];
          return String(val ?? "").trim() !== "";
        })
      );
      if (f.required && filled.length < (f.minItems ?? 1)) {
        errors[f.key] = `${f.label} must have at least ${f.minItems ?? 1} item(s).`;
        continue;
      }
      for (let i = 0; i < filled.length; i++) {
        const item = filled[i] as any;
        for (const sf of sub) {
          const raw = item?.[sf.key];
          const str = String(raw ?? "").trim();
          if (sf.required && !str) {
            errors[f.key] = `${sf.label} is required for each ${f.label.toLowerCase().replace(/s$/, "") || "item"}.`;
            break;
          }
          if (sf.type === "number" && str) {
            const n = Number(str);
            if (!Number.isFinite(n)) {
              errors[f.key] = `${sf.label} must be a valid number.`;
              break;
            }
          }
        }
        if (errors[f.key]) break;
      }
      if (errors[f.key]) continue;
      const custom = f.validate?.(filled, form);
      if (custom) errors[f.key] = custom;
      continue;
    }

    // Managed image galleries (Cloudinary URLs).
    if (f.kind === "imageList") {
      const arr = Array.isArray(v)
        ? v.map((x: any) => String(x ?? "").trim()).filter(Boolean)
        : [];
      const minItems = f.minItems ?? 1;
      if (f.required && arr.length < minItems) {
        errors[f.key] =
          minItems === 1
            ? `${f.label} is required.`
            : `${f.label} must have at least ${minItems} item(s).`;
        continue;
      }
      if (arr.some((url: string) => !/^https?:\/\/\S+$/i.test(url))) {
        errors[f.key] = `${f.label} must contain valid image URLs.`;
        continue;
      }
      const custom = f.validate?.(arr, form);
      if (custom) errors[f.key] = custom;
      continue;
    }

    // Multi-value fields (tag inputs / reference lists).
    if (f.kind === "tagInput" || f.kind === "refList" || f.kind === "searchableRefList" || f.kind === "tags") {
      const arr = Array.isArray(v)
        ? v
        : (typeof v === "string" ? v.split(",").map((x) => x.trim()).filter(Boolean) : []);
      const minItems = f.minItems ?? 1;
      if (f.required && arr.length < minItems) {
        errors[f.key] = minItems === 1 ? `${f.label} is required.` : `${f.label} must have at least ${minItems} item(s).`;
        continue;
      }
      if (f.kind === "tagInput" && arr.some((item) => !String(item ?? "").trim())) {
        errors[f.key] = `${f.label} cannot contain empty items.`;
        continue;
      }
      const custom = f.validate?.(arr, form);
      if (custom) errors[f.key] = custom;
      continue;
    }

    if (f.kind === "boolean") {
      const custom = f.validate?.(Boolean(v), form);
      if (custom) errors[f.key] = custom;
      continue;
    }

    const str = String(v ?? "").trim();
    if (!str) {
      if (f.required) {
        errors[f.key] = `${f.label} is required.`;
        continue;
      }
      // Optional empty field: still let custom checks run (e.g. "required if X").
      const custom = f.validate?.(v, form);
      if (custom) errors[f.key] = custom;
      continue;
    }

    if (f.kind === "number") {
      const num = Number(v);
      if (!Number.isFinite(num)) {
        errors[f.key] = `${f.label} must be a valid number.`;
        continue;
      }
      if (!Number.isInteger(num)) {
        errors[f.key] = `${f.label} must be a whole number.`;
        continue;
      }
      if (f.min !== undefined && num < f.min) {
        errors[f.key] = `${f.label} must be at least ${f.min}.`;
        continue;
      }
      if (f.max !== undefined && num > f.max) {
        errors[f.key] = `${f.label} must be at most ${f.max}.`;
        continue;
      }
    }

    if (f.kind === "select" && f.options && !f.options.includes(str)) {
      errors[f.key] = `Choose a valid ${f.label.toLowerCase()}.`;
      continue;
    }

    if (f.pattern && !f.pattern.test(str)) {
      errors[f.key] = f.patternMessage ?? `${f.label} is invalid.`;
      continue;
    }

    if (f.kind === "image" && !/^https?:\/\/\S+$/i.test(str)) {
      errors[f.key] = `${f.label} must be a valid image URL.`;
      continue;
    }


    const custom = f.validate?.(v, form);
    if (custom) errors[f.key] = custom;
  }

  return errors;
}

export interface AdminCreateFormValues {
  name: string;
  email: string;
  password: string;
  role: string;
}

export function validateAdminCreateForm(form: AdminCreateFormValues): ValidationErrors {
  const errors: ValidationErrors = {};
  const name = form.name.trim();
  const email = form.email.trim();

  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";

  if (!email) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";

  if (!form.password) errors.password = "Password is required.";
  else if (form.password.length < 8) errors.password = "Password must be at least 8 characters.";

  if (form.role !== "admin" && form.role !== "superadmin") errors.role = "Choose a valid role.";

  return errors;
}

export interface AdminEditFormValues {
  name: string;
  role: string;
  isActive: boolean;
  password: string;
}

export function validateAdminEditForm(form: AdminEditFormValues): ValidationErrors {
  const errors: ValidationErrors = {};
  const name = form.name.trim();

  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  if (form.role !== "admin" && form.role !== "superadmin") errors.role = "Choose a valid role.";
  if (form.password && form.password.length < 8) errors.password = "Password must be at least 8 characters.";

  return errors;
}

export function validateAdminLoginForm(email: string, password: string): ValidationErrors {
  const errors: ValidationErrors = {};
  const trimmedEmail = email.trim();

  if (!trimmedEmail) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Password is required.";

  return errors;
}
