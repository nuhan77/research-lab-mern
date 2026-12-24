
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

import { PersonCard } from "../components/PersonCard";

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

const resource = "people" as const;

const label = "People";
const singular = "Person";

/* ============================================================
   CONTACT PLATFORMS
   ============================================================ */

const CONTACT_PLATFORMS = [
  {
    value: "googleScholar",
    label: "Google Scholar",
    placeholder: "https://scholar.google.com/...",
  },
  {
    value: "orcid",
    label: "ORCID",
    placeholder: "0000-0000-0000-0000 or https://orcid.org/...",
  },
  {
    value: "researchGate",
    label: "ResearchGate",
    placeholder: "https://www.researchgate.net/profile/...",
  },
  {
    value: "linkedin",
    label: "LinkedIn",
    placeholder: "https://www.linkedin.com/in/...",
  },
  {
    value: "github",
    label: "GitHub",
    placeholder: "https://github.com/...",
  },
  {
    value: "website",
    label: "Personal Website",
    placeholder: "https://...",
  },
  {
    value: "facebook",
    label: "Facebook",
    placeholder: "https://facebook.com/...",
  },
  {
    value: "instagram",
    label: "Instagram",
    placeholder: "https://instagram.com/...",
  },
  {
    value: "youtube",
    label: "YouTube",
    placeholder: "https://youtube.com/...",
  },
  {
    value: "whatsapp",
    label: "WhatsApp",
    placeholder: "https://wa.me/...",
  },
  {
    value: "telegram",
    label: "Telegram",
    placeholder: "https://t.me/...",
  },
] as const;

const CONTACT_KEYS = CONTACT_PLATFORMS.map(
  (platform) => platform.value
);

type ContactLinkValue = {
  platform: string;
  url: string;
};


/* ============================================================
   CONTACT HELPERS
   ============================================================ */

function contactLinksFromRow(
  row: AdminRow | null
): ContactLinkValue[] {
  if (!row) return [];

  const links: ContactLinkValue[] = [];

  for (const key of CONTACT_KEYS) {
    const url = String(
      (row as any)[key] ?? ""
    ).trim();

    if (url) {
      links.push({
        platform: key,
        url,
      });
    }
  }

  return links;
}

function applyContactLinksToBody(
  body: Record<string, any>,
  form: AdminForm
) {
  const links = Array.isArray(form.contactLinks)
    ? (form.contactLinks as ContactLinkValue[])
    : [];

  // Clear all supported platforms first.
  for (const key of CONTACT_KEYS) {
    body[key] = "";
  }

  // Apply selected contact links.
  for (const link of links) {
    const platform = String(
      link?.platform ?? ""
    ).trim();

    const url = String(
      link?.url ?? ""
    ).trim();

    if (!platform || !url) continue;

    if (
      (CONTACT_KEYS as readonly string[]).includes(
        platform
      )
    ) {
      body[platform] = url;
    }
  }

  delete body.contactLinks;
}


/* ============================================================
   FORM FIELDS
   ============================================================ */

/**
 * Ordering is intentionally not included.
 *
 * The position is controlled exclusively through the card's
 * up/down buttons and the dedicated reorder API.
 */

const fields: FieldConfig[] = [
  {
    key: "ordering",
    label: "Order",
    kind: "number",
    required: true,
  },

  {
    key: "name",
    label: "Name",
    kind: "text",
    required: true,
    placeholder: "Full name",
  },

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

  {
    key: "position",
    label: "Position",
    kind: "text",
    required: true,
    placeholder: "e.g. Associate Professor",
  },

  {
    key: "biography",
    label: "Biography",
    kind: "textarea",
    required: true,
    rows: 8,
    expandable: true,
    placeholder: "Short academic biography…",
  },

  {
    key: "email",
    label: "Email",
    kind: "text",
    placeholder: "name@example.com",
  },

  {
    key: "phone",
    label: "Phone Number",
    kind: "text",
    placeholder: "+880-...",
  },

  {
    key: "contactLinks",
    label: "Contact Information",
    kind: "contactLinks",
    contactPlatforms: CONTACT_PLATFORMS.map(
      (platform) => ({ ...platform })
    ),
  },

  {
    key: "image",
    label: "Image",
    kind: "image",
    uploadScope: "people",
  },

  {
    key: "joinedDate",
    label: "Joined Date",
    kind: "date",
  },

  {
    key: "researchInterests",
    label: "Research Interests",
    kind: "tagInput",
    placeholder: "Type and press Enter to add",
  },

  {
    key: "awards",
    label: "Awards",
    kind: "tagInput",
    placeholder: "Type and press Enter to add",
  },

  {
    key: "education",
    label: "Education",
    kind: "objectList",
    addItemLabel: "Add Education",
    emptyItemLabel: "No education entries added yet.",
    objectListFields: [
      {
        key: "degree",
        label: "Degree",
        placeholder: "e.g. Ph.D. in Electrical and Electronic Engineering",
        required: true,
        width: "full",
      },
      {
        key: "institution",
        label: "Institution",
        placeholder: "e.g. Bangladesh University of Engineering and Technology",
        required: true,
        width: "full",
      },
      {
        key: "year",
        label: "Year",
        placeholder: "e.g. 2024",
        type: "number",
        required: true,
      },
      {
        key: "status",
        label: "Expected",
        type: "boolean",
        checkedValue: "Expected",
      },
    ],
  },

  {
    key: "experience",
    label: "Professional Experience",
    kind: "objectList",
    addItemLabel: "Add Experience",
    emptyItemLabel: "No professional experience added yet.",
    objectListFields: [
      {
        key: "role",
        label: "Role / Position",
        placeholder: "e.g. Associate Professor",
        required: true,
        width: "full",
      },
      {
        key: "institution",
        label: "Institution / Organization",
        placeholder: "e.g. Islamic University, Kushtia",
        required: true,
      },
      {
        key: "period",
        label: "Period",
        placeholder: "e.g. 2019 – Present",
        required: true,
      },
    ],
  },

  {
    key: "featured",
    label: "Featured",
    kind: "boolean",
  },
];


/* ============================================================
   PEOPLE PAGE
   ============================================================ */

export function PeoplePage() {
  const content = useAdminContent();

  const allRows = content.rowsFor(resource);
  const refOptions = content.refOptions;

  /* ----------------------------------------------------------
     LOCAL UI STATE
     ---------------------------------------------------------- */

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [modalOpen, setModalOpen] = useState(false);

  const [editing, setEditing] =
    useState<AdminRow | null>(null);

  const [form, setForm] = useState<AdminForm>({});

  const [deleting, setDeleting] =
    useState<AdminRow | null>(null);

  const [deleteBusy, setDeleteBusy] = useState(false);

  const [movingKey, setMovingKey] =
    useState<string | null>(null);


  /* ----------------------------------------------------------
     SORT RECORDS
     ---------------------------------------------------------- */

  const orderedRows = useMemo(() => {
    return [...allRows].sort((a, b) => {
      const aOrder = Number(a.ordering ?? 0);
      const bOrder = Number(b.ordering ?? 0);

      return (
        aOrder - bOrder ||
        String(a._id).localeCompare(String(b._id))
      );
    });
  }, [allRows]);


  /* ----------------------------------------------------------
     DETECT ACTIVE FILTERS
     ---------------------------------------------------------- */

  const hasActiveViewFilter =
    query.trim().length > 0 ||
    selectedCategory !== "All";

  /**
   * Reordering is allowed only when all records are visible.
   *
   * This prevents swapping a visible person with someone
   * hidden by search or category filtering.
   */
  const canReorder =
    !hasActiveViewFilter &&
    !content.loading &&
    !content.error &&
    !movingKey &&
    orderedRows.length > 1;


  /* ----------------------------------------------------------
     CATEGORY OPTIONS
     ---------------------------------------------------------- */

  const personCategories = useMemo(() => {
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

  const filters = [
    {
      id: "category",
      label: "Category",
      value: selectedCategory,
      defaultValue: "All",

      description:
        "Filter people by their role in the lab.",

      options: [
        "All",
        ...personCategories,
      ].map((category) => ({
        label: category,
        value: category,
      })),

      onChange: setSelectedCategory,
    },
  ];


  /* ----------------------------------------------------------
     FILTER RECORDS
     ---------------------------------------------------------- */

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return orderedRows.filter((row) => {
      const matchesCategory =
        selectedCategory === "All" ||
        String(row.category ?? "") ===
          selectedCategory;

      const matchesSearch =
        q === "" ||
        String(row.name ?? "")
          .toLowerCase()
          .includes(q) ||
        String(row.position ?? "")
          .toLowerCase()
          .includes(q) ||
        (
          Array.isArray(row.researchInterests)
            ? row.researchInterests
            : []
        ).some((interest: unknown) =>
          String(interest)
            .toLowerCase()
            .includes(q)
        );

      return matchesCategory && matchesSearch;
    });
  }, [
    orderedRows,
    selectedCategory,
    query,
  ]);


  /* ----------------------------------------------------------
     CREATE PERSON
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
      contactLinks: [],
      ordering: String(allRows.length + 1),
    });

    setModalOpen(true);
  };


  /* ----------------------------------------------------------
     EDIT PERSON
     ---------------------------------------------------------- */

  const openEdit = (row: AdminRow) => {
    setEditing(row);

    setForm({
      ...initialForm(
        resource,
        fields,
        row,
        refOptions
      ),
      contactLinks: contactLinksFromRow(row),
    });

    setModalOpen(true);
  };


  /* ----------------------------------------------------------
     SAVE PERSON
     ---------------------------------------------------------- */

  const handleSubmit = async () => {
    const body = buildBody(fields, form);

    applyContactLinksToBody(body, form);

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
          "Failed to reload people after reordering:",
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
     MOVE PERSON
     ---------------------------------------------------------- */

  const movePerson = async (
    row: AdminRow,
    direction: -1 | 1
  ) => {
    const key = rowKey(row);

    // Never reorder a filtered list.
    if (hasActiveViewFilter) return;

    // Prevent simultaneous reorder requests.
    if (movingKey || content.loading) return;

    const currentIndex = orderedRows.findIndex(
      (person) =>
        String(person._id) === String(row._id)
    );

    if (currentIndex === -1) return;

    const targetIndex = currentIndex + direction;

    // Check valid boundaries.
    if (
      targetIndex < 0 ||
      targetIndex >= orderedRows.length
    ) {
      return;
    }

    // Capture the count at the moment of the request.
    const expectedCount = allRows.length;

    if (expectedCount !== orderedRows.length) {
      alert(
        "The displayed collection is inconsistent. Please reload before reordering."
      );

      await content.reload(resource);
      return;
    }

    setMovingKey(key);

    try {
      // The backend performs the actual database swap.
      const result = await adminApi.reorder(
        resource,
        String(row._id),
        targetIndex,
        expectedCount
      );

      // Verify the server's result.
      if (
        !result.success ||
        result.total !== expectedCount
      ) {
        throw new Error(
          "The collection count changed during reordering. Reloading the latest data."
        );
      }

      // Load authoritative records from MongoDB.
      await content.reload(resource);
    } catch (error: any) {
      /**
       * Even if the request failed, the backend might have
       * committed before the connection was interrupted.
       *
       * Reload before showing the error.
       */
      try {
        await content.reload(resource);
      } catch (reloadError) {
        console.error(
          "Failed to reload people:",
          reloadError
        );
      }

      alert(
        error?.message ||
        "Reordering failed. The latest data has been reloaded."
      );
    } finally {
      setMovingKey(null);
    }
  };


  /* ----------------------------------------------------------
     DELETE PERSON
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

      {/* ------------------------------------------------------
          SEARCH AND CREATE
         ------------------------------------------------------ */}

      <div className="flex flex-wrap items-center justify-between gap-3">

        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by name, position, or research interest..."
          label="Search people"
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


      {/* ------------------------------------------------------
          FILTERED REORDER NOTICE
         ------------------------------------------------------ */}

      {hasActiveViewFilter && !content.loading && (
        <p className="text-xs text-[var(--text-tertiary)]">
          Clear your search and category filters to enable
          reordering. Positions are based on the complete
          collection.
        </p>
      )}


      {/* ------------------------------------------------------
          LOADING STATE
         ------------------------------------------------------ */}

      {content.loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[4/5] animate-pulse rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]"
            />
          ))}

        </div>
      )}


      {/* ------------------------------------------------------
          ERROR STATE
         ------------------------------------------------------ */}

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


      {/* ------------------------------------------------------
          EMPTY STATE
         ------------------------------------------------------ */}

      {!content.loading &&
        !content.error &&
        filtered.length === 0 && (
          <p className="text-[var(--text-tertiary)]">
            No {label.toLowerCase()} found.
          </p>
        )}


      {/* ------------------------------------------------------
          PEOPLE GRID
         ------------------------------------------------------ */}

      {!content.loading &&
        !content.error &&
        filtered.length > 0 && (

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filtered.map((row, index) => {
              const key = rowKey(row);

              // Position in the COMPLETE sorted collection,
              // not the filtered collection.
              const orderIndex = orderedRows.findIndex(
                (person) =>
                  String(person._id) === String(row._id)
              );

              /**
               * Display position is calculated from the
               * sorted array.
               *
               * This ensures:
               * 12 records = last card displays 12.
               *
               * It also hides gaps in legacy ordering data
               * while the database is being normalized.
               */
              const displayRow: AdminRow = {
                ...row,
                ordering: orderIndex,
              };

              return (
                <PersonCard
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
                    movePerson(row, direction)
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


      {/* ------------------------------------------------------
          CREATE / EDIT MODAL
         ------------------------------------------------------ */}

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


      {/* ------------------------------------------------------
          DELETE CONFIRMATION
         ------------------------------------------------------ */}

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

export const PeopleRoute = (
  <Route
    path="people"
    element={<PeoplePage />}
  />
);
