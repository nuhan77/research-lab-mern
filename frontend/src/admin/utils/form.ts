"use client";

import type { AdminRow } from "../api/adminApi";
import type { FieldConfig, RefOption } from "./fields";

export type AdminForm = Record<string, any>;

/** Build an empty create form or hydrate an edit form from a context row. */
export function initialForm(
  resource: string,
  fields: FieldConfig[],
  row: AdminRow | null,
  refOptions: Record<string, RefOption[]> = {},
): AdminForm {
  if (!row) {
    const state: AdminForm = {};
    const defaultDate = new Date().toISOString().slice(0, 10);
    for (const f of fields) {
      switch (f.kind) {
        case "text":
        case "textarea":
        case "select":
        case "ref":
        case "number":
        case "tags":
        case "tagInput":
        case "image":
          state[f.key] = "";
          break;
        case "date":
          state[f.key] = defaultDate;
          break;
        case "boolean":
          state[f.key] = false;
          break;
        case "refList":
        case "searchableRefList":
        case "contactLinks":
        case "objectList":
        case "imageList":
          state[f.key] = [];
          break;
      }
    }
    return state;
  }

  const state: AdminForm = {};
  for (const f of fields) {
    let v = row[f.key];
    if (f.kind === "tags") v = Array.isArray(v) ? v.join(", ") : "";
    if (f.kind === "tagInput") v = Array.isArray(v) ? v : [];
    if (f.kind === "refList") v = Array.isArray(v) ? v : [];
    if (f.kind === "searchableRefList") v = Array.isArray(v) ? v : [];
    if (f.kind === "contactLinks") v = Array.isArray(v) ? v : [];
    if (f.kind === "objectList") v = Array.isArray(v) ? v : [];
    if (f.kind === "imageList") v = Array.isArray(v) ? v : [];
    if (f.kind === "ref" && typeof v === "string" && v) {
      if (resource === "projects") {
        const people = refOptions.people ?? [];
        const needle = v.trim().toLowerCase();
        const match = people.find(
          (o) => o.label.trim().toLowerCase() === needle || o.value === v
        );
        if (match) v = match.value;
      }
    }
    switch (f.kind) {
      case "text":
      case "textarea":
      case "select":
      case "date":
      case "ref":
      case "image":
        state[f.key] = v ?? "";
        break;
      case "number":
        if (f.key === "ordering") {
          state[f.key] = v === undefined || v === null || v === "" ? "" : Number(v) + 1;
        } else {
          state[f.key] = v === undefined || v === null || v === "" ? "" : v;
        }
        break;
      case "boolean":
        state[f.key] = Boolean(v);
        break;
      case "tags":
        state[f.key] = v ?? "";
        break;
      case "tagInput":
        state[f.key] = Array.isArray(v) ? v : [];
        break;
      case "refList":
      case "searchableRefList":
      case "contactLinks":
      case "objectList":
      case "imageList":
        state[f.key] = Array.isArray(v) ? v : [];
        break;
    }
  }
  return state;
}

/** Convert validated form values to the API payload for one resource. */
export function buildBody(fields: FieldConfig[], form: AdminForm): Record<string, any> {
  const body: Record<string, any> = {};
  for (const f of fields) {
    const v = form[f.key];
    switch (f.kind) {
      case "text":
      case "textarea":
      case "select":
      case "ref":
        body[f.key] = v ?? "";
        break;
      case "image":
        body[f.key] = String(v ?? "").trim();
        break;
      case "date":
        body[f.key] = v || undefined;
        break;
      case "number":
        if (f.key === "ordering") {
          body[f.key] = v === "" || v === undefined || v === null ? undefined : Number(v) - 1;
        } else {
          body[f.key] = v === "" || v === undefined || v === null ? undefined : Number(v);
        }
        break;
      case "boolean":
        body[f.key] = Boolean(v);
        break;
      case "tags": {
        const s = Array.isArray(v) ? v.join(", ") : String(v ?? "");
        body[f.key] = s.split(",").map((x) => x.trim()).filter(Boolean);
        break;
      }
      case "tagInput":
        body[f.key] = Array.isArray(v) ? v : [];
        break;
      case "refList":
      case "searchableRefList":
        body[f.key] = Array.isArray(v) ? v : [];
        break;
      case "imageList":
        body[f.key] = Array.isArray(v)
          ? v.map((x: any) => String(x ?? "").trim()).filter(Boolean)
          : [];
        break;
      case "contactLinks":
        body[f.key] = Array.isArray(v)
          ? v
              .map((x: any) => ({
                platform: String(x?.platform ?? "").trim(),
                url: String(x?.url ?? "").trim(),
              }))
              .filter((x: any) => x.platform || x.url)
          : [];
        break;
      case "objectList": {
        const sub = f.objectListFields ?? [];
        body[f.key] = Array.isArray(v)
          ? v
              .map((item: any) => {
                const out: Record<string, any> = {};
                for (const sf of sub) {
                  const raw = item?.[sf.key];
                  if (sf.type === "number") {
                    const n = raw === "" || raw === undefined || raw === null ? undefined : Number(raw);
                    out[sf.key] = Number.isFinite(n) ? n : undefined;
                  } else {
                    out[sf.key] = String(raw ?? "").trim();
                  }
                }
                return out;
              })
              .filter((item: Record<string, any>) =>
                sub.some((sf) => {
                  const val = item[sf.key];
                  return val !== undefined && val !== "" && val !== null;
                })
              )
          : [];
        break;
      }
    }
  }
  return body;
}
