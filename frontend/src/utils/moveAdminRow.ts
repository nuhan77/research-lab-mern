import type { Dispatch, SetStateAction } from "react";

import {
  adminApi,
  type AdminResource,
  type AdminRow,
} from "@/admin/api/adminApi";

/**
 * Sort records by ordering.
 * If ordering is missing or duplicated, preserve the original
 * relative position as a deterministic fallback.
 */
export function sortAdminRows<T extends AdminRow>(
  rows: T[]
): T[] {
  return rows
    .map((row, originalIndex) => ({
      row,
      originalIndex,
    }))
    .sort((a, b) => {
      const aOrder = Number(a.row.ordering);
      const bOrder = Number(b.row.ordering);

      const aValue = Number.isFinite(aOrder)
        ? aOrder
        : a.originalIndex;

      const bValue = Number.isFinite(bOrder)
        ? bOrder
        : b.originalIndex;

      return (
        aValue - bValue ||
        a.originalIndex - b.originalIndex
      );
    })
    .map(({ row }) => row);
}

/**
 * Ensure the frontend always has continuous zero-based positions.
 */
export function normalizeAdminRows<T extends AdminRow>(
  rows: T[]
): T[] {
  return sortAdminRows(rows).map((row, index) => ({
    ...row,
    ordering: index,
  }));
}

/**
 * Shared move-up / move-down functionality for every admin page.
 *
 * - Finds the selected record.
 * - Swaps it with its adjacent record.
 * - Updates the UI optimistically.
 * - Sends one reorder request to the backend.
 * - Reloads the server's canonical ordering.
 * - Restores the latest server state if the operation fails.
 */
export async function moveAdminRow<T extends AdminRow>(
  resource: AdminResource,
  rows: T[],
  setRows: Dispatch<SetStateAction<T[]>>,
  rowId: string,
  direction: -1 | 1
): Promise<void> {
  const originalRows = rows;

  const sortedRows = sortAdminRows(rows);

  const currentIndex = sortedRows.findIndex(
    (row) => String(row._id) === rowId
  );

  if (currentIndex === -1) {
    throw new Error("The selected record could not be found.");
  }

  const targetIndex = currentIndex + direction;

  // Prevent moving outside the available positions.
  if (
    targetIndex < 0 ||
    targetIndex >= sortedRows.length
  ) {
    return;
  }

  const movingRecord = sortedRows[currentIndex];

  // Always use the MongoDB _id for the reorder endpoint.
  const documentId = String(movingRecord._id);

  // Optimistic local swap.
  const optimisticRows = [...sortedRows];

  [
    optimisticRows[currentIndex],
    optimisticRows[targetIndex],
  ] = [
    optimisticRows[targetIndex],
    optimisticRows[currentIndex],
  ];

  // Update every displayed position.
  setRows(
    optimisticRows.map((row, index) => ({
      ...row,
      ordering: index,
    }))
  );

  try {
    // Only one backend request is required.
    await adminApi.reorder(
      resource,
      documentId,
      targetIndex,
      rows.length
    );

    // Get the authoritative ordering from the backend.
    const latestRows = await adminApi.list<T>(resource);

    setRows(normalizeAdminRows(latestRows));
  } catch (error) {
    // The request might have committed even if its response
    // was lost. Try to recover the actual backend state.
    try {
      const latestRows = await adminApi.list<T>(resource);

      setRows(normalizeAdminRows(latestRows));
    } catch {
      // If the server cannot be reached, restore the old UI.
      setRows(originalRows);
    }

    throw error;
  }
}