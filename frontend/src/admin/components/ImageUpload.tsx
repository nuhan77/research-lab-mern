"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2, RefreshCw, Trash2, Upload } from "lucide-react";
import { adminApi } from "../api/adminApi";
import type { UploadScope } from "../utils/fields";

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
];
const ACCEPT_ATTR = ACCEPTED_TYPES.join(",");
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const HELPER_TEXT = "JPG, PNG, WEBP, GIF or AVIF · max 8 MB · converted to WebP";

function validateFile(file: File): string | null {
  if (!ACCEPTED_TYPES.includes(file.type.toLowerCase())) {
    return "Unsupported image type. Use JPG, PNG, WEBP, GIF or AVIF.";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "Image must be 8 MB or smaller.";
  }
  return null;
}

function errorMessage(err: unknown, fallback: string): string {
  if (err && typeof err === "object" && "message" in err) {
    const message = String((err as { message?: unknown }).message ?? "").trim();
    if (message) return message;
  }
  return fallback;
}

/** Keeps the parent form informed while one or more uploads are in flight. */
function useBusyTracker(onBusyChange?: (busy: boolean) => void) {
  const active = useRef(0);
  return {
    start() {
      active.current += 1;
      onBusyChange?.(true);
    },
    stop() {
      active.current = Math.max(0, active.current - 1);
      if (active.current === 0) onBusyChange?.(false);
    },
  };
}

export function ImageUpload({
  value,
  onChange,
  scope,
  error,
  onBusyChange,
}: {
  value: string;
  onChange: (url: string) => void;
  scope: UploadScope;
  error?: string;
  onBusyChange?: (busy: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const busy = useBusyTracker(onBusyChange);
  const [uploading, setUploading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [value]);

  const openPicker = () => {
    if (uploading) return;
    inputRef.current?.click();
  };

  const uploadFile = async (file: File) => {
    const validation = validateFile(file);
    if (validation) {
      setLocalError(validation);
      return;
    }
    setLocalError(null);
    setUploading(true);
    busy.start();
    try {
      const uploaded = await adminApi.uploads.image(file, scope);
      setImgFailed(false);
      onChange(uploaded.url);
    } catch (err) {
      setLocalError(errorMessage(err, "Upload failed. Please try again."));
    } finally {
      setUploading(false);
      busy.stop();
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (uploading) return;
    const file = e.dataTransfer.files?.[0];
    if (file) void uploadFile(file);
  };

  const hasPreview = Boolean(value) && !imgFailed;
  const shownError = localError || error;

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT_ATTR}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void uploadFile(file);
        }}
        aria-label="Choose an image to upload"
      />

      {hasPreview ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!uploading) setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className={`overflow-hidden rounded-xl border bg-[var(--bg-tertiary)] transition-colors ${
            dragOver
              ? "border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/30"
              : shownError
                ? "border-red-500"
                : "border-[var(--border-primary)]"
          }`}
        >
          <div className="relative">
            <img
              src={value}
              alt="Uploaded image preview"
              className="h-44 w-full object-cover"
              onError={() => setImgFailed(true)}
            />
            {uploading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/45 text-white">
                <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
                <span className="text-xs font-medium">Uploading…</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={openPicker}
          onDragOver={(e) => {
            e.preventDefault();
            if (!uploading) setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          disabled={uploading}
          className={`flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-8 text-center transition-colors duration-200 disabled:cursor-wait ${
            dragOver
              ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/5"
              : shownError
                ? "border-red-500"
                : "border-[var(--border-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-tertiary)]"
          }`}
        >
          {uploading ? (
            <>
              <Loader2 className="h-6 w-6 animate-spin text-[var(--accent-primary)]" aria-hidden="true" />
              <span className="text-sm font-medium text-[var(--text-secondary)]">Uploading…</span>
            </>
          ) : (
            <>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-tertiary)] text-[var(--accent-primary)]">
                <Upload className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {imgFailed ? "Current image could not be loaded" : "Click to upload or drag and drop"}
              </span>
              <span className="text-xs text-[var(--text-tertiary)]">
                {imgFailed ? "Upload a new image to replace it" : HELPER_TEXT}
              </span>
            </>
          )}
        </button>
      )}

      {value && (
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-xs text-[var(--text-tertiary)]">
            {uploading ? "Uploading image…" : "Image stored in Cloudinary"}
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={openPicker}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] disabled:opacity-50"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Replace
            </button>
            <button
              type="button"
              onClick={() => {
                setLocalError(null);
                onChange("");
              }}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-tertiary)] transition-colors hover:bg-red-500/10 hover:text-red-500 disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Remove
            </button>
          </div>
        </div>
      )}

      {!value && !shownError && (
        <p className="text-xs text-[var(--text-tertiary)]">{HELPER_TEXT}</p>
      )}
      {shownError && (
        <p className="text-xs text-red-500" role="alert">
          {shownError}
        </p>
      )}
    </div>
  );
}

export function ImageListUpload({
  value,
  onChange,
  scope,
  error,
  onBusyChange,
}: {
  value: string[];
  onChange: (urls: string[]) => void;
  scope: UploadScope;
  error?: string;
  onBusyChange?: (busy: boolean) => void;
}) {
  const items = Array.isArray(value) ? value : [];
  const inputRef = useRef<HTMLInputElement>(null);
  const busy = useBusyTracker(onBusyChange);
  const [uploading, setUploading] = useState(false);
  const [uploadingNames, setUploadingNames] = useState<string[]>([]);
  const [localError, setLocalError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const openPicker = () => {
    if (uploading) return;
    inputRef.current?.click();
  };

  const uploadFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    // Skip invalid files instead of aborting the whole batch.
    const validFiles: File[] = [];
    const skipped: string[] = [];
    for (const file of files) {
      const validation = validateFile(file);
      if (validation) skipped.push(`${file.name} — ${validation}`);
      else validFiles.push(file);
    }

    if (validFiles.length === 0) {
      setLocalError(skipped.join("\n"));
      return;
    }

    setLocalError(
      skipped.length > 0
        ? `Skipped ${skipped.length} file(s):\n${skipped.join("\n")}`
        : null
    );
    setUploading(true);
    busy.start();
    setUploadingNames(validFiles.map((f) => f.name));
    let next = [...items];
    try {
      for (const file of validFiles) {
        try {
          const uploaded = await adminApi.uploads.image(file, scope);
          next = [...next, uploaded.url];
          onChange(next);
        } catch (err) {
          setLocalError(errorMessage(err, "Upload failed. Please try again."));
          break;
        } finally {
          setUploadingNames((prev) => prev.slice(1));
        }
      }
    } finally {
      setUploading(false);
      setUploadingNames([]);
      busy.stop();
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (uploading) return;
    if (e.dataTransfer.files?.length) void uploadFiles(e.dataTransfer.files);
  };

  const removeAt = (index: number) => {
    if (uploading) return;
    const removed = items[index];
    if (removed) {
      setFailedUrls((prev) => {
        if (!prev[removed]) return prev;
        const next = { ...prev };
        delete next[removed];
        return next;
      });
    }
    onChange(items.filter((_, i) => i !== index));
  };

  const shownError = localError || error;

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT_ATTR}
        multiple
        className="hidden"
        onChange={(e) => {
          const files = e.target.files ? Array.from(e.target.files) : [];
          e.target.value = "";
          if (files.length) void uploadFiles(files);
        }}
        aria-label="Choose images to upload"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!uploading) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`rounded-xl transition-colors ${
          dragOver ? "ring-2 ring-[var(--accent-primary)]/40 ring-offset-2 ring-offset-[var(--bg-secondary)]" : ""
        }`}
      >
        {items.length === 0 && !uploading ? (
          <button
            type="button"
            onClick={openPicker}
            className={`flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-8 text-center transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-tertiary)] ${
              shownError ? "border-red-500" : "border-[var(--border-primary)]"
            }`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-tertiary)] text-[var(--accent-primary)]">
              <ImagePlus className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-medium text-[var(--text-primary)]">
              Click to upload or drag and drop images
            </span>
            <span className="text-xs text-[var(--text-tertiary)]">{HELPER_TEXT}</span>
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {items.map((url, index) => (
              <div
                key={`${url}-${index}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--border-primary)] bg-[var(--bg-tertiary)]"
              >
                {failedUrls[url] ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1 px-2 text-center text-xs text-[var(--text-tertiary)]">
                    <ImagePlus className="h-5 w-5" aria-hidden="true" />
                    Preview unavailable
                  </div>
                ) : (
                  <img
                    src={url}
                    alt={`Gallery image ${index + 1}`}
                    className="h-full w-full object-cover"
                    onError={() => setFailedUrls((prev) => ({ ...prev, [url]: true }))}
                  />
                )}
                <button
                  type="button"
                  onClick={() => removeAt(index)}
                  disabled={uploading}
                  className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-black/55 text-white transition-colors hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50"
                  aria-label={`Remove image ${index + 1}`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}

            {uploadingNames.map((name, uploadIndex) => (
              <div
                key={`uploading-${uploadIndex}-${name}`}
                className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-primary)] bg-[var(--bg-tertiary)] px-2 text-center"
              >
                <Loader2 className="h-5 w-5 animate-spin text-[var(--accent-primary)]" aria-hidden="true" />
                <span className="w-full truncate text-[11px] text-[var(--text-tertiary)]">{name}</span>
              </div>
            ))}

            <button
              type="button"
              onClick={openPicker}
              disabled={uploading}
              className="flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[var(--border-primary)] text-[var(--text-tertiary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--accent-primary)] disabled:cursor-wait disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : (
                <ImagePlus className="h-5 w-5" aria-hidden="true" />
              )}
              <span className="text-xs font-medium">{uploading ? "Uploading…" : "Add images"}</span>
            </button>
          </div>
        )}
      </div>

      {shownError ? (
        <p className="whitespace-pre-line text-xs text-red-500" role="alert">
          {shownError}
        </p>
      ) : (
        <p className="text-xs text-[var(--text-tertiary)]">
          {items.length > 0 ? `${items.length} image${items.length === 1 ? "" : "s"} · ` : ""}
          {HELPER_TEXT}
        </p>
      )}
    </div>
  );
}
