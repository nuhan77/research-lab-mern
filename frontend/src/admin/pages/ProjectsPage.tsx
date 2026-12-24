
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

import { ProjectCard } from "../components/ProjectCard";

import {
  rowKey,
  useAdminContent,
} from "../contexts/AdminContentContext";

import type { FieldConfig } from "../utils/fields";

import {
  buildBody,
  initialForm,
  type AdminForm,
} from "../utils/form";


/* ============================================================
   RESOURCE CONFIGURATION
   ============================================================ */

const resource = "projects" as const;

const label = "Projects";
const singular = "Project";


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
  },

  {
    key: "shortDescription",
    label: "Short Description",
    kind: "textarea",
    rows: 4,
    required: true,
  },

  {
    key: "description",
    label: "Description",
    kind: "textarea",
    rows: 8,
    expandable: true,
    required: true,
  },

  {
    key: "researchArea",
    label: "Research Area",
    kind: "ref",
    refModel: "areas",
    placeholder: "Select a research area…",
    required: true,
  },

  {
    key: "status",
    label: "Status",
    kind: "select",
    options: [
      "Ongoing",
      "Completed",
      "Planned",
    ],
    placeholder: "Select a status…",
    required: true,
  },

  {
    key: "startDate",
    label: "Start Date",
    kind: "date",
    required: true,
  },

  {
    key: "endDate",
    label: "End Date",
    kind: "date",
    required: true,
  },

  {
    key: "supervisor",
    label: "Supervisor",
    kind: "ref",
    refModel: "people",
    placeholder: "Select a supervisor…",
  },

  {
    key: "teamMembers",
    label: "Team Members",
    kind: "searchableRefList",
    refModel: "people",
    required: true,
    minItems: 1,
  },

  {
    key: "outcomes",
    label: "Outcomes",
    kind: "tagInput",
  },

  {
    key: "publications",
    label: "Publications",
    kind: "searchableRefList",
    refModel: "publications",
  },

  {
    key: "thumbnail",
    label: "Thumbnail",
    kind: "image",
    uploadScope: "project-thumbnail",
  },

  {
    key: "images",
    label: "Images",
    kind: "imageList",
    uploadScope: "project-gallery",
  },

  {
    key: "featured",
    label: "Featured",
    kind: "boolean",
  },
];


/* ============================================================
   DATE HELPERS
   ============================================================ */

/** Format a Date as local YYYY-MM-DD without UTC shifting. */
function toDateInput(date: Date): string {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}


/** Add calendar months, clamping to the target month's last day. */
function addMonths(
  date: Date,
  months: number
): Date {
  const target = new Date(
    date.getFullYear(),
    date.getMonth() + months,
    1
  );

  const lastDay = new Date(
    target.getFullYear(),
    target.getMonth() + 1,
    0
  ).getDate();

  target.setDate(
    Math.min(date.getDate(), lastDay)
  );

  return target;
}


/* ============================================================
   ORDERING HELPERS
   ============================================================ */

/**
 * Sort projects by stored ordering.
 *
 * Records with missing or invalid ordering values appear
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
   PROJECTS PAGE
   ============================================================ */

export function ProjectsPage() {
  const content = useAdminContent();

  const allRows = content.rowsFor(resource);
  const refOptions = content.refOptions;


  /* ----------------------------------------------------------
     LOCAL STATE
     ---------------------------------------------------------- */

  const [query, setQuery] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [selectedStatus, setSelectedStatus] =
    useState("All");

  const [sort, setSort] = useState<
    "order" | "latest" | "oldest"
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
     PROJECT CATEGORIES
     ---------------------------------------------------------- */

  const projectCategories = useMemo(() => {
    const categories = new Set<string>();

    for (const row of allRows) {
      const category = String(
        row.category ?? ""
      ).trim();

      if (category) {
        categories.add(category);
      }
    }

    return [...categories].sort();
  }, [allRows]);


  /* ----------------------------------------------------------
     SEARCH FILTERS
     ---------------------------------------------------------- */

  const statuses = [
    "All",
    "Ongoing",
    "Completed",
    "Planned",
  ];

  const filters = [
    {
      id: "category",
      label: "Category",
      value: selectedCategory,
      defaultValue: "All",

      description:
        "Filter projects by research category.",

      options: [
        "All",
        ...projectCategories,
      ].map((category) => ({
        label: category,
        value: category,
      })),

      onChange: setSelectedCategory,
    },

    {
      id: "status",
      label: "Project status",
      value: selectedStatus,
      defaultValue: "All",

      description:
        "Filter projects by their current status.",

      options: statuses.map((status) => ({
        label: status,
        value: status,
      })),

      onChange: setSelectedStatus,
    },

    {
      id: "sort",
      label: "Sort results",
      value: sort,
      defaultValue: "order",

      description:
        "Choose how project results are organized.",

      options: [
        {
          label: "Default order",
          value: "order",
        },
        {
          label: "Latest",
          value: "latest",
        },
        {
          label: "Oldest",
          value: "oldest",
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
    selectedCategory !== "All" ||
    selectedStatus !== "All";

  /**
   * Reordering is enabled only when the complete collection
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
     FILTER AND SORT PROJECTS
     ---------------------------------------------------------- */

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const out = orderedRows.filter((row) => {
      const matchesCategory =
        selectedCategory === "All" ||
        String(row.category ?? "") === selectedCategory;

      const matchesStatus =
        selectedStatus === "All" ||
        String(row.status ?? "") === selectedStatus;

      const matchesSearch =
        q === "" ||
        String(row.title ?? "")
          .toLowerCase()
          .includes(q) ||
        String(row.shortDescription ?? "")
          .toLowerCase()
          .includes(q) ||
        (
          Array.isArray(row.outcomes)
            ? row.outcomes
            : []
        ).some((technology: unknown) =>
          String(technology)
            .toLowerCase()
            .includes(q)
        );

      return (
        matchesCategory &&
        matchesStatus &&
        matchesSearch
      );
    });

    // Manual ordering is the default display sequence.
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
      const positionA =
        orderPosition.get(rowKey(a)) ?? 0;

      const positionB =
        orderPosition.get(rowKey(b)) ?? 0;

      const dateA = new Date(
        String(a.startDate ?? "")
      ).getTime();

      const dateB = new Date(
        String(b.startDate ?? "")
      ).getTime();

      const safeA = Number.isNaN(dateA) ? 0 : dateA;
      const safeB = Number.isNaN(dateB) ? 0 : dateB;

      if (sort === "latest") {
        return (
          safeB - safeA ||
          positionA - positionB
        );
      }

      return (
        safeA - safeB ||
        positionA - positionB
      );
    });
  }, [
    orderedRows,
    selectedCategory,
    selectedStatus,
    query,
    sort,
  ]);


  /* ----------------------------------------------------------
     CREATE PROJECT
     ---------------------------------------------------------- */

  const openCreate = () => {
    const now = new Date();

    const supervisor =
      (refOptions.people ?? []).find(
        (option) => /jalal uddin/i.test(option.label)
      )?.value ?? "";

    setEditing(null);

    setForm({
      ...initialForm(
        resource,
        fields,
        null,
        refOptions
      ),

      startDate: toDateInput(now),

      endDate: toDateInput(
        addMonths(now, 4)
      ),

      supervisor,

      // Default order to append after the current last record.
      ordering: String(allRows.length + 1),
    });

    setModalOpen(true);
  };


  /* ----------------------------------------------------------
     EDIT PROJECT
     ---------------------------------------------------------- */

  const openEdit = (row: AdminRow) => {
    setEditing(row);

    setForm(
      initialForm(
        resource,
        fields,
        row,
        refOptions
      )
    );

    setModalOpen(true);
  };


  /* ----------------------------------------------------------
     SAVE PROJECT
     ---------------------------------------------------------- */

  const handleSubmit = async () => {
    const body = buildBody(fields, form);

    // Category is derived from the selected research area.
    const area = (
      refOptions.areas ?? []
    ).find(
      (option) => option.value === form.researchArea
    );

    if (area) {
      body.category = area.label;
    }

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
          "Failed to reload projects after reordering:",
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
     MOVE PROJECT
     ---------------------------------------------------------- */

  const moveProject = async (
    row: AdminRow,
    direction: -1 | 1
  ) => {
    if (!canReorder) return;

    const key = rowKey(row);

    const index = orderedRows.findIndex(
      (project) =>
        rowKey(project) === key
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

    // Frontend collection consistency check.
    if (orderedRows.length !== expectedCount) {
      alert(
        "The project collection is inconsistent. Reloading the latest data."
      );

      await content.reload(resource);
      return;
    }

    const documentId = String(row._id ?? "");

    if (!documentId) {
      alert("The project ID is missing.");
      return;
    }

    setMovingKey(key);

    try {
      // Backend performs the actual swap.
      const result = await adminApi.reorder(
        resource,
        documentId,
        targetIndex,
        expectedCount
      );

      // Verify the response before refreshing.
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
      // Reload even when the request fails. The server might
      // have committed the swap before a connection error.
      try {
        await content.reload(resource);
      } catch (reloadError) {
        console.error(
          "Failed to reload projects:",
          reloadError
        );
      }

      alert(
        error?.message ||
        "Project reordering failed."
      );
    } finally {
      setMovingKey(null);
    }
  };


  /* ----------------------------------------------------------
     DELETE PROJECT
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
          placeholder="Search projects by title, description, or outcome..."
          label="Search projects"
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
            complete project collection.
          </p>
        )}


      {/* LOADING */}

      {content.loading && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-96 animate-pulse rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]"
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


      {/* PROJECT GRID */}

      {!content.loading &&
        !content.error &&
        filtered.length > 0 && (

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {filtered.map((row, index) => {
              const key = rowKey(row);

              // Canonical position in the complete collection.
              const orderIndex = orderedRows.findIndex(
                (project) =>
                  rowKey(project) === key
              );

              // Ensure card order displays 1 through N.
              const displayRow: AdminRow = {
                ...row,
                ordering: orderIndex,
              };

              return (
                <ProjectCard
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
                    moveProject(row, direction)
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

export const ProjectsRoute = (
  <Route
    path="projects"
    element={<ProjectsPage />}
  />
);
