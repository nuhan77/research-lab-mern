"use client";

export type UploadScope =
  | "people"
  | "news"
  | "project-thumbnail"
  | "project-gallery"
  | "area-gallery"
  | "home"
  | "about"
  | "gallery";

export type FieldKind =
  | "text"
  | "textarea"
  | "number"
  | "ordering"
  | "boolean"
  | "select"
  | "date"
  | "tags"
  | "tagInput"
  | "ref"
  | "refList"
  | "searchableRefList"
  | "contactLinks"
  | "objectList"
  | "image"
  | "imageList";

export interface ContactPlatformOption {
  value: string;
  label: string;
  placeholder?: string;
}

export interface ObjectListSubField {
  key: string;
  label: string;
  placeholder?: string;
  type?: "text" | "number" | "boolean";
  required?: boolean;
  /** Render width hint: "full" (default) or "half". */
  width?: "full" | "half";
  /** For `type: "boolean"` — string stored when checked (default "true"). */
  checkedValue?: string;
  /** For `type: "boolean"` — string stored when unchecked (default ""). */
  uncheckedValue?: string;
}

export interface FieldConfig {
  key: string;
  label: string;
  kind: FieldKind;
  options?: string[];
  /** Placeholder text for text inputs and the empty option in select / ref dropdowns. */
  placeholder?: string;
  refModel?: "people" | "projects" | "publications" | "areas";
  required?: boolean;
  rows?: number;
  expandable?: boolean;
  minItems?: number;
  /** Inclusive bounds for number fields. */
  min?: number;
  max?: number;
  /** Regex for text fields (checked when the value is non-empty). */
  pattern?: RegExp;
  patternMessage?: string;
  /**
   * Extra field-level check. Receives the raw form value and the whole form,
   * and returns an error message (or undefined when valid).
   */
  validate?: (value: any, form: Record<string, any>) => string | undefined;
  /** Optional label that depends on the current form values. */
  dynamicLabel?: (form: Record<string, any>) => string;
  /** Platform choices for `contactLinks` fields. */
  contactPlatforms?: ContactPlatformOption[];
  /** Sub-field definitions for `objectList` fields. */
  objectListFields?: ObjectListSubField[];
  /** Button/add label for objectList items. */
  addItemLabel?: string;
  /** Empty-state text for objectList items. */
  emptyItemLabel?: string;
  /** Upload destination for `image` / `imageList` fields (Cloudinary scope). */
  uploadScope?: UploadScope;
}

export interface ColumnConfig {
  key: string;
  label: string;
  /** When set, the field holds a ref slug and the card resolves it to a label. */
  refModel?: "areas";
  /** Clamp the value on the card (for long text fields). */
  clamp?: boolean;
}

export interface RefOption {
  value: string;
  label: string;
}
