
"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Route } from "react-router-dom";

import { SearchBar } from "@/components/filters";

import {
  adminApi,
  type AdminRow,
} from "../api/adminApi";

import {
  ConfirmDialog,
  ResourceFormModal,
} from "../components/Modal";

import { PublicationCard } from "../components/PublicationCard";

import {
  rowKey,
  useAdminContent,
} from "../contexts/AdminContentContext";

import type { FieldConfig, RefOption } from "../utils/fields";

import {
  buildBody,
  initialForm,
  type AdminForm,
} from "../utils/form";

import { publicationTypes } from "@/data/publications";


/* ============================================================
   RESOURCE CONFIGURATION
   ============================================================ */

const resource = "publications" as const;

const label = "Publications";
const singular = "Publication";


/* ============================================================
   VALIDATION
   ============================================================ */

const DOI_PATTERN = /^10\.\d{4,9}\/\S+$/;
const URL_PATTERN = /^https?:\/\/\S+$/i;


/* ============================================================
   DYNAMIC VENUE LABELS
   ============================================================ */

const VENUE_LABELS: Record<string, string> = {
  "Journal Article": "Journal Name",
  "Conference Paper": "Conference Name",
  "Conference Proceedings": "Conference Name",
  "Book Chapter": "Book Name",
  Patent: "Patent Name",
  "Technical Report": "Report Name",
  Thesis: "Thesis Name",
};


/* ============================================================
   FORM FIELDS
   ============================================================ */

/**
 * Ordering is intentionally excluded.
 * Position is controlled through the card's up/down controls.
 */

const fields: FieldConfig[] = [
  {
    key: "ordering",
    label: "Order",
    kind: "number",
    required: true,
  },

  {
    key: "title",
    label: "Title",
    kind: "text",
    required: true,
    placeholder:
      "e.g. Semantic Navigation with Vision-Language Models",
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
    dynamicLabel: (form) =>
      VENUE_LABELS[String(form.type ?? "").trim()] ??
      "Journal Name",
  },

  {
    key: "year",
    label: "Year",
    kind: "number",
    required: true,
    min: 1900,
    max: 2100,
  },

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

  {
    key: "volume",
    label: "Volume",
    kind: "text",
    placeholder: "e.g. 40",
  },

  {
    key: "issue",
    label: "Issue",
    kind: "text",
    placeholder: "e.g. 3",
  },

  {
    key: "pages",
    label: "Pages",
    kind: "text",
    placeholder: "e.g. 1234-1251",
  },

  {
    key: "doi",
    label: "DOI",
    kind: "text",
    placeholder: "e.g. 10.1109/TRO.2024.123456",
    pattern: DOI_PATTERN,
    patternMessage:
      "Enter a valid DOI (e.g. 10.1109/TRO.2024.123456).",
  },

  {
    key: "additionalInformation",
    label: "Additional Information",
    kind: "text",
    placeholder: "e.g. Invited paper, Best Paper Award",
  },

  {
    key: "pdfAvailable",
    label: "PDF Available",
    kind: "boolean",
  },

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

  {
    key: "featured",
    label: "Featured",
    kind: "boolean",
  },
];


/* ============================================================
   AUTHOR NAME HELPERS
   ============================================================ */

/** Strip common honorifics from person names. */
function personNameParts(label: string): string[] {
  return label
    .replace(/^(Dr|Prof|Mr|Mrs|Ms|Engr)\.?\s+/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

/**
 * Resolve an existing abbreviated author string
 * such as "J. Uddin" to a person reference.
 */
function personIdForAuthor(
  authorName: string,
  people: RefOption[]
): string | undefined {
  const name = authorName.trim();

  if (!name) return undefined;

  const exact = people.find(
    (person) =>
      person.label.trim().toLowerCase() ===
      name.toLowerCase()
  );

  if (exact) return exact.value;

  const parts = name
    .replace(/\./g, "")
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length < 2) return undefined;

  const authorSurname =
    parts[parts.length - 1].toLowerCase();

  const authorInitials = parts
    .slice(0, -1)
    .map((part) => part.charAt(0).toLowerCase());

  const matches = people.filter((person) => {
    const personParts = personNameParts(person.label);

    if (personParts.length < 2) return false;

    const personSurname =
      personParts[personParts.length - 1].toLowerCase();

    if (personSurname !== authorSurname) return false;

    const personInitials = personParts
      .slice(0, -1)
      .map((part) => part.charAt(0).toLowerCase());

    return authorInitials.every(
      (initial) => personInitials.includes(initial)
    );
  });

  return matches.length === 1
    ? matches[0].value
    : undefined;
}


/* ============================================================
   ORDERING HELPERS
   ============================================================ */

/**
 * Sort by stored ordering.
 *
 * Records with missing or invalid ordering values are placed
 * after valid positions. _id provides a deterministic tie-breaker.
 */
function sortByOrdering(rows: AdminRow[]): AdminRow[] {
  return rows
    .map((row, originalIndex) => ({
      row,
      originalIndex,
    }))
    .sort((a, b) => {
      const aRaw = a.row.ordering;
      const bRaw = b.row.ordering;

      const aOrder = Number(aRaw);
      const bOrder = Number(bRaw);

      const aValid =
        typeof aRaw === "number" &&
        Number.isFinite(aOrder);

      const bValid =
        typeof bRaw === "number" &&
        Number.isFinite(bOrder);

      if (aValid && bValid) {
        return (
          aOrder - bOrder ||
          String(a.row._id).localeCompare(String(b.row._id))
        );
      }

      if (aValid) return -1;
      if (bValid) return 1;

      return a.originalIndex - b.originalIndex;
    })
    .map(({ row }) => row);
}


/* ============================================================
   PUBLICATIONS PAGE
   ============================================================ */

export function PublicationsPage() {
  const content = useAdminContent();

  const allRows = content.rowsFor(resource);
  const refOptions = content.refOptions;


  /* ----------------------------------------------------------
     LOCAL STATE
     ---------------------------------------------------------- */

  const [query, setQuery] = useState("");

  const [selectedYear, setSelectedYear] =
    useState("All");

  const [selectedType, setSelectedType] =
    useState("All");

  const [selectedAuthor, setSelectedAuthor] =
    useState("All");

  const [sort, setSort] = useState<
    | "order"
    | "year-asc"
    | "year-desc"
    | "title-asc"
    | "title-desc"
    | "type-asc"
    | "type-desc"
  >("order");

  const [modalOpen, setModalOpen] = useState(false);

  const [editing, setEditing] =
    useState<AdminRow | null>(null);

  const [form, setForm] =
    useState<AdminForm>({});

  const [deleting, setDeleting] =
    useState<AdminRow | null>(null);

  const [deleteBusy, setDeleteBusy] =
    useState(false);

  const [movingKey, setMovingKey] =
    useState<string | null>(null);


  /* ----------------------------------------------------------
     SORT COMPLETE COLLECTION BY ORDERING
     ---------------------------------------------------------- */

  const orderedRows = useMemo(
    () => sortByOrdering(allRows),
    [allRows]
  );


  /* ----------------------------------------------------------
     PUBLICATION YEARS
     ---------------------------------------------------------- */

  const publicationYears = useMemo(() => {
    const years = new Set<number>();

    for (const row of allRows) {
      const year = Number(row.year);

      if (Number.isFinite(year)) {
        years.add(year);
      }
    }

    return [...years].sort((a, b) => b - a);
  }, [allRows]);


  /* ----------------------------------------------------------
     PUBLICATION TYPES
     ---------------------------------------------------------- */

  const availableTypes = useMemo(() => {
    const types = new Set<string>();

    for (const row of allRows) {
      const type = String(row.type ?? "").trim();

      if (type) types.add(type);
    }

    return [...types].sort();
  }, [allRows]);


  /* ----------------------------------------------------------
     AUTHORS
     ---------------------------------------------------------- */

  const allAuthors = useMemo(() => {
    const authors = new Set<string>();

    for (const row of allRows) {
      const rowAuthors = Array.isArray(row.authors)
        ? row.authors
        : [];

      for (const author of rowAuthors) {
        const name =
          typeof author === "string"
            ? author
            : author &&
                typeof author === "object" &&
                "name" in (author as object)
              ? String(
                  (author as { name: unknown }).name ?? ""
                )
              : "";

        if (name.trim()) {
          authors.add(name.trim());
        }
      }
    }

    return [...authors].sort();
  }, [allRows]);


  /* ----------------------------------------------------------
     SEARCH FILTERS
     ---------------------------------------------------------- */

  const filters = [
    {
      id: "year",
      label: "Publication year",
      value: selectedYear,
      defaultValue: "All",

      description:
        "Filter publications by their publication year.",

      options: [
        {
          label: "All Years",
          value: "All",
        },
        ...publicationYears.map((year) => ({
          label: year.toString(),
          value: year.toString(),
        })),
      ],

      onChange: setSelectedYear,
    },

    {
      id: "type",
      label: "Publication type",
      value: selectedType,
      defaultValue: "All",

      description:
        "Choose a category of research publication.",

      options: [
        {
          label: "All Types",
          value: "All",
        },
        ...availableTypes.map((type) => ({
          label: type,
          value: type,
        })),
      ],

      onChange: setSelectedType,
    },

    {
      id: "author",
      label: "Author",
      value: selectedAuthor,
      defaultValue: "All",

      description:
        "Find publications by a specific researcher.",

      options: [
        {
          label: "All Authors",
          value: "All",
        },
        ...allAuthors.map((author) => ({
          label: author,
          value: author,
        })),
      ],

      onChange: setSelectedAuthor,
    },

    {
      id: "sort",
      label: "Sort results",
      value: sort,
      defaultValue: "order",

      description:
        "Choose how publication results are organized.",

      options: [
        {
          label: "Default order",
          value: "order",
        },
        {
          label: "Publication year — Ascending",
          value: "year-asc",
        },
        {
          label: "Publication year — Descending",
          value: "year-desc",
        },
        {
          label: "Title — Ascending (A–Z)",
          value: "title-asc",
        },
        {
          label: "Title — Descending (Z–A)",
          value: "title-desc",
        },
        {
          label: "Publication type — Ascending",
          value: "type-asc",
        },
        {
          label: "Publication type — Descending",
          value: "type-desc",
        },
      ],

      onChange: (value: string) =>
        setSort(value as typeof sort),
    },
  ];


  /* ----------------------------------------------------------
     FILTER STATE
     ---------------------------------------------------------- */

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedYear !== "All" ||
    selectedType !== "All" ||
    selectedAuthor !== "All";

  /**
   * Reordering is only allowed when the complete collection
   * is displayed in its manual ordering.
   */
  const canReorder =
    !hasActiveFilters &&
    sort === "order" &&
    !content.loading &&
    !content.error &&
    !movingKey &&
    orderedRows.length > 1;


  /* ----------------------------------------------------------
     FILTER AND SORT PUBLICATIONS
     ---------------------------------------------------------- */

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const out = orderedRows.filter((row) => {
      const authors = (
        Array.isArray(row.authors)
          ? row.authors
          : []
      )
        .map((author: unknown) =>
          typeof author === "string"
            ? author
            : author &&
                typeof author === "object" &&
                "name" in (author as object)
              ? String(
                  (author as { name: unknown }).name ?? ""
                )
              : ""
        )
        .filter(Boolean);

      const keywords = Array.isArray(row.keywords)
        ? row.keywords
        : [];

      const matchesYear =
        selectedYear === "All" ||
        String(row.year ?? "") === selectedYear;

      const matchesType =
        selectedType === "All" ||
        String(row.type ?? "") === selectedType;

      const matchesAuthor =
        selectedAuthor === "All" ||
        authors.includes(selectedAuthor);

      const matchesSearch =
        q === "" ||
        String(row.title ?? "")
          .toLowerCase()
          .includes(q) ||
        authors.some((author) =>
          author.toLowerCase().includes(q)
        ) ||
        String(row.journal ?? "")
          .toLowerCase()
          .includes(q) ||
        keywords.some((keyword: unknown) =>
          String(keyword)
            .toLowerCase()
            .includes(q)
        );

      return (
        matchesYear &&
        matchesType &&
        matchesAuthor &&
        matchesSearch
      );
    });

    // Default view preserves the canonical ordering sequence.
    if (sort === "order") {
      return out;
    }

    const orderPosition = new Map(
      orderedRows.map((row, index) => [
        rowKey(row),
        index,
      ])
    );

    return [...out].sort((a, b) => {
      const positionA = orderPosition.get(rowKey(a)) ?? 0;
      const positionB = orderPosition.get(rowKey(b)) ?? 0;

      const yearA = Number(a.year) || 0;
      const yearB = Number(b.year) || 0;

      const titleA = String(a.title ?? "");
      const titleB = String(b.title ?? "");

      const typeA = String(a.type ?? "");
      const typeB = String(b.type ?? "");

      switch (sort) {
        case "year-asc":
          return (
            yearA - yearB ||
            positionA - positionB
          );

        case "year-desc":
          return (
            yearB - yearA ||
            positionA - positionB
          );

        case "title-asc":
          return (
            titleA.localeCompare(titleB) ||
            positionA - positionB
          );

        case "title-desc":
          return (
            titleB.localeCompare(titleA) ||
            positionA - positionB
          );

        case "type-asc":
          return (
            typeA.localeCompare(typeB) ||
            positionA - positionB
          );

        case "type-desc":
          return (
            typeB.localeCompare(typeA) ||
            positionA - positionB
          );

        default:
          return positionA - positionB;
      }
    });
  }, [
    orderedRows,
    selectedYear,
    selectedType,
    selectedAuthor,
    query,
    sort,
  ]);


  /* ----------------------------------------------------------
     CREATE PUBLICATION
     ---------------------------------------------------------- */

  const openCreate = () => {
    setEditing(null);

    setForm({
      ...initialForm(
        resource,
        fields,
        null,
        refOptions
      ),
      ordering: String(allRows.length + 1),
    });

    setModalOpen(true);
  };


  /* ----------------------------------------------------------
     EDIT PUBLICATION
     ---------------------------------------------------------- */

  const openEdit = (row: AdminRow) => {
    const next = initialForm(
      resource,
      fields,
      row,
      refOptions
    );

    const people = refOptions.people ?? [];

    // Existing records store author names.
    // Map names back to person reference values.
    next.authors = (
      Array.isArray(row.authors)
        ? row.authors
        : []
    ).map(
      (name: unknown) =>
        personIdForAuthor(
          String(name ?? ""),
          people
        ) ?? String(name ?? "")
    );

    setEditing(row);
    setForm(next);
    setModalOpen(true);
  };


  /* ----------------------------------------------------------
     SAVE PUBLICATION
     ---------------------------------------------------------- */

  const handleSubmit = async () => {
    const body = buildBody(fields, form);

    const people = refOptions.people ?? [];

    const authorValues: string[] = Array.isArray(form.authors)
      ? form.authors
      : [];

    body.authors = [
      ...new Set(
        authorValues
          .map(
            (value) =>
              people.find(
                (option) => option.value === value
              )?.label ?? value
          )
          .map((name) => String(name).trim())
          .filter(Boolean)
      ),
    ];

    // Related publications are derived from project membership.
    body.relatedPublications = [];

    // Ordering is managed exclusively by the reorder endpoint.
    delete body.ordering;

    const desiredOrder = Number(form.ordering);
    const total = allRows.length;

    if (editing) {
      await content.updateResource(
        resource,
        rowKey(editing),
        body
      );

      const currentOrder = Number(editing.ordering) + 1;

      if (
        Number.isInteger(desiredOrder) &&
        desiredOrder !== currentOrder
      ) {
        await applyOrderChange(
          rowKey(editing),
          desiredOrder,
          total
        );
      }
    } else {
      const created = await content.createResource(
        resource,
        body
      );

      // New records are appended by the backend.
      // Move the record when a different position was chosen.
      const nextTotal = total + 1;

      if (
        created &&
        Number.isInteger(desiredOrder) &&
        desiredOrder < nextTotal
      ) {
        await applyOrderChange(
          rowKey(created),
          desiredOrder,
          nextTotal
        );
      }
    }
  };

  /**
   * Apply the order chosen in the modal through the
   * dedicated reorder endpoint. The record content is
   * already saved, so a failure here only leaves the
   * position unchanged.
   */
  const applyOrderChange = async (
    id: string,
    targetOrder: number,
    expectedCount: number
  ) => {
    try {
      const result = await adminApi.reorder(
        resource,
        id,
        targetOrder - 1,
        expectedCount
      );

      if (
        !result.success ||
        result.total !== expectedCount
      ) {
        throw new Error(
          "The collection changed while applying the new order."
        );
      }

      await content.reload(resource);
    } catch {
      try {
        await content.reload(resource);
      } catch (reloadError) {
        console.error(
          "Failed to reload publications after reordering:",
          reloadError
        );
      }

      alert(
        "The changes were saved, but the new order could not be applied. The latest data has been reloaded."
      );
    }
  };


  /* ----------------------------------------------------------
     PUBLISH / DRAFT
     ---------------------------------------------------------- */

  const togglePublish = async (row: AdminRow) => {
    try {
      await content.setResourcePublished(
        resource,
        rowKey(row),
        !row.isPublished
      );
    } catch (error: any) {
      alert(
        error?.message ||
        "Publish toggle failed."
      );
    }
  };


  /* ----------------------------------------------------------
     MOVE PUBLICATION
     ---------------------------------------------------------- */

  const movePublication = async (
    row: AdminRow,
    direction: -1 | 1
  ) => {
    if (!canReorder) return;

    const key = rowKey(row);

    const index = orderedRows.findIndex(
      (publication) =>
        rowKey(publication) === key
    );

    if (index === -1) return;

    const targetIndex = index + direction;

    if (
      targetIndex < 0 ||
      targetIndex >= orderedRows.length
    ) {
      return;
    }

    const expectedCount = allRows.length;

    // Frontend consistency check.
    if (orderedRows.length !== expectedCount) {
      alert(
        "The publication collection is inconsistent. Reloading the latest data."
      );

      await content.reload(resource);
      return;
    }

    const documentId = String(row._id ?? "");

    if (!documentId) {
      alert("The publication ID is missing.");
      return;
    }

    setMovingKey(key);

    try {
      const result = await adminApi.reorder(
        resource,
        documentId,
        targetIndex,
        expectedCount
      );

      if (
        !result.success ||
        result.total !== expectedCount ||
        result.ordering !== targetIndex
      ) {
        throw new Error(
          "The reorder verification failed. Reloading the collection."
        );
      }

      await content.reload(resource);
    } catch (error: any) {
      try {
        await content.reload(resource);
      } catch (reloadError) {
        console.error(
          "Failed to reload publications:",
          reloadError
        );
      }

      alert(
        error?.message ||
        "Publication reordering failed."
      );
    } finally {
      setMovingKey(null);
    }
  };


  /* ----------------------------------------------------------
     DELETE PUBLICATION
     ---------------------------------------------------------- */

  const confirmDelete = async () => {
    if (!deleting || deleteBusy) return;

    setDeleteBusy(true);

    try {
      await content.deleteResource(
        resource,
        rowKey(deleting)
      );

      setDeleting(null);
    } catch (error: any) {
      alert(
        error?.message ||
        "Delete failed."
      );
    } finally {
      setDeleteBusy(false);
    }
  };


  /* ==========================================================
     RENDER
     ========================================================== */

  return (
    <div className="space-y-6">

      {/* SEARCH AND CREATE */}

      <div className="flex flex-wrap items-center justify-between gap-3">

        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search publications by title, author, journal, or keyword..."
          label="Search publications"
          className="w-full md:w-[560px]"
          filters={filters}
        />

        <button
          type="button"
          onClick={openCreate}
          className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 font-medium text-white transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          New {label}
        </button>

      </div>


      {/* REORDER NOTICE */}

      {(hasActiveFilters || sort !== "order") &&
        !content.loading && (
          <p className="text-xs text-[var(--text-tertiary)]">
            Clear your search and filters and select Default order
            to enable reordering. Positions are based on the
            complete publication collection.
          </p>
        )}


      {/* LOADING */}

      {content.loading && (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">

          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-40 animate-pulse rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]"
            />
          ))}

        </div>
      )}


      {/* ERROR */}

      {content.error && !content.loading && (
        <div
          className="flex items-center justify-between rounded-2xl border border-red-500/30 bg-red-500/5 p-4"
          role="alert"
        >
          <p className="text-sm text-red-500">
            {content.error}
          </p>

          <button
            type="button"
            onClick={() => content.reload(resource)}
            className="rounded-xl border border-[var(--border-primary)] px-3 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-tertiary)]"
          >
            Retry
          </button>
        </div>
      )}


      {/* EMPTY */}

      {!content.loading &&
        !content.error &&
        filtered.length === 0 && (
          <p className="text-[var(--text-tertiary)]">
            No {label.toLowerCase()} found.
          </p>
        )}


      {/* PUBLICATION GRID */}

      {!content.loading &&
        !content.error &&
        filtered.length > 0 && (

          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">

            {filtered.map((row, index) => {
              const key = rowKey(row);

              // Find the canonical position in the complete list.
              const orderIndex = orderedRows.findIndex(
                (publication) =>
                  rowKey(publication) === key
              );

              // Display positions are always continuous.
              const displayRow: AdminRow = {
                ...row,
                ordering: orderIndex,
              };

              return (
                <PublicationCard
                  key={key}
                  row={displayRow}
                  delay={Math.min(index, 8) * 0.04}

                  onEdit={() => openEdit(row)}

                  onTogglePublish={() =>
                    togglePublish(row)
                  }

                  onDelete={() =>
                    setDeleting(row)
                  }

                  onMove={(direction) =>
                    movePublication(row, direction)
                  }

                  canMoveUp={
                    canReorder &&
                    orderIndex > 0
                  }

                  canMoveDown={
                    canReorder &&
                    orderIndex >= 0 &&
                    orderIndex < orderedRows.length - 1
                  }

                  moving={Boolean(movingKey)}
                />
              );
            })}

          </div>
        )}


      {/* CREATE / EDIT MODAL */}

      <ResourceFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          editing
            ? `Edit ${singular}`
            : `Add ${singular}`
        }
        fields={fields}
        form={form}
        setForm={setForm}
        refOptions={refOptions}
        editing={Boolean(editing)}
        total={allRows.length}
        onSave={handleSubmit}
        submitLabel={
          editing
            ? "Save Changes"
            : `Add ${singular}`
        }
        savingLabel="Saving..."
        size="lg"
      />


      {/* DELETE CONFIRMATION */}

      <ConfirmDialog
        isOpen={!!deleting}
        onClose={() => {
          if (!deleteBusy) {
            setDeleting(null);
          }
        }}
        title={`Delete this ${singular}?`}
        message={
          <p className="text-sm text-[var(--text-secondary)]">
            {String(
              deleting?.title ??
              deleting?.name ??
              ""
            )}
            {" "}— this action cannot be undone. Related
            references will be cleaned up.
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


/* ============================================================
   ROUTE
   ============================================================ */

export const PublicationsRoute = (
  <Route
    path="publications"
    element={<PublicationsPage />}
  />
);
