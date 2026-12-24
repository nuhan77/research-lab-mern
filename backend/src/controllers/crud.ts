
import type { Model, ClientSession } from "mongoose";
import type { Request, Response } from "express";

import { ApiError, asyncHandler } from "../utils/errors";
import { resolveBySlug, uniqueSlug } from "../utils/resolve";
import { slugify } from "../utils/slugify";

import {
  cleanupManagedImages,
  collectImageUrls,
  removedImageUrls,
} from "../services/imageCleanup";

/* ============================================================
   TYPES
   ============================================================ */

export interface CrudConfig {
  model: Model<any>;
  serialize: (doc: any, mode: "public" | "admin") => unknown;
  searchFields: string[];
  slugSource: (body: Record<string, any>) => string;
  defaultSort: Record<string, 1 | -1>;
  sortableFields?: string[];
  populate?: string[];

  mapRefs?: (
    body: Record<string, any>
  ) => Promise<Record<string, unknown>>;

  afterDelete?: (
    slug: string,
    snapshot?: any
  ) => Promise<void>;

  afterCreate?: (doc: any) => Promise<void> | void;

  afterUpdate?: (doc: any) => Promise<void> | void;

  beforeCreate?: (
    body: Record<string, any>,
    slug: string
  ) =>
    | Promise<Record<string, unknown>>
    | Record<string, unknown>;

  beforeUpdate?: (
    body: Record<string, any>,
    doc: any
  ) =>
    | Promise<Record<string, unknown>>
    | Record<string, unknown>;

  imageFields?: string[];
}

interface OrderingRecord {
  _id: any;
  ordering?: number;
}

/* ============================================================
   GENERAL HELPERS
   ============================================================ */

function parseBool(value: unknown): boolean | undefined {
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
}

async function populateDocument(
  doc: any,
  populateFields?: string[]
) {
  if (populateFields?.length) {
    await doc.populate(populateFields);
  }
}

/* ============================================================
   TRANSACTION HELPER
   ============================================================ */

async function withModelTransaction<T>(
  model: Model<any>,
  callback: (session: ClientSession) => Promise<T>
): Promise<T> {
  const session = await model.db.startSession();

  try {
    let result!: T;

    await session.withTransaction(async () => {
      result = await callback(session);
    });

    return result;
  } finally {
    await session.endSession();
  }
}

/* ============================================================
   ORDERING HELPERS
   ============================================================ */

/**
 * Fetch every record in deterministic display order.
 *
 * Existing duplicate ordering values are resolved using _id.
 */
async function getOrderingRecords(
  model: Model<any>,
  session: ClientSession
): Promise<OrderingRecord[]> {
  return (await model
    .find({})
    .select({ _id: 1, ordering: 1 })
    .sort({ ordering: 1, _id: 1 })
    .session(session)
    .lean()) as OrderingRecord[];
}

/**
 * Rebuild continuous zero-based ordering.
 *
 * First move every document to a unique temporary position.
 * Then assign its final position.
 *
 * The temporary phase avoids collisions with a unique
 * database index on ordering.
 *
 * This function must run inside a transaction.
 */
async function writeDenseOrdering(
  model: Model<any>,
  records: OrderingRecord[],
  session: ClientSession
): Promise<void> {
  if (records.length === 0) return;

  const existingOrders = records
    .map((record) => Number(record.ordering))
    .filter(Number.isFinite);

  const maximumExisting = existingOrders.length
    ? Math.max(...existingOrders)
    : -1;

  const temporaryBase =
    Math.max(
      maximumExisting,
      records.length - 1,
      0
    ) +
    records.length +
    100;

  if (
    !Number.isSafeInteger(
      temporaryBase + records.length
    )
  ) {
    throw new Error(
      "Unable to generate safe temporary ordering values."
    );
  }

  // Phase 1: Give each record a unique temporary position.
  const temporaryOperations = records.map(
    (record, index) => ({
      updateOne: {
        filter: { _id: record._id },
        update: {
          $set: {
            ordering: temporaryBase + index,
          },
        },
      },
    })
  );

  await model.bulkWrite(
    temporaryOperations as any,
    {
      session,
      ordered: true,
    }
  );

  // Phase 2: Assign final positions 0 through N-1.
  const finalOperations = records.map(
    (record, index) => ({
      updateOne: {
        filter: { _id: record._id },
        update: {
          $set: {
            ordering: index,
          },
        },
      },
    })
  );

  await model.bulkWrite(
    finalOperations as any,
    {
      session,
      ordered: true,
    }
  );
}

/* ============================================================
   REORDER HANDLER FACTORY
   ============================================================ */

/**
 * Creates a common reorder endpoint for any ordered collection.
 *
 * PATCH /admin/:resource/:id/reorder
 *
 * Request:
 * { "ordering": 4 }
 *
 * The selected record swaps with the record currently
 * occupying zero-based position 4.
 */

export function createReorderHandler(model: Model<any>) {
  return asyncHandler(
    async (req: Request, res: Response) => {
      const targetOrder = req.body?.ordering;
      const expectedCount = req.body?.expectedCount;

      if (
        typeof targetOrder !== "number" ||
        !Number.isSafeInteger(targetOrder) ||
        targetOrder < 0
      ) {
        throw ApiError.badRequest(
          "Ordering must be a non-negative integer."
        );
      }

      if (
        expectedCount !== undefined &&
        (
          typeof expectedCount !== "number" ||
          !Number.isSafeInteger(expectedCount) ||
          expectedCount < 0
        )
      ) {
        throw ApiError.badRequest(
          "Expected count must be a non-negative integer."
        );
      }

      const total = await withModelTransaction(
        model,
        async (session) => {
          // CHECK 1: Get the authoritative database count.
          const beforeCount = await model
            .countDocuments({})
            .session(session);

          const records = await getOrderingRecords(
            model,
            session
          );

          // CHECK 2: The fetched collection must match the count.
          if (records.length !== beforeCount) {
            throw new Error(
              "Collection count mismatch before reordering."
            );
          }

          // CHECK 3: Detect a stale frontend list.
          if (
            expectedCount !== undefined &&
            expectedCount !== beforeCount
          ) {
            throw ApiError.badRequest(
              "The collection has changed. Reload it before reordering."
            );
          }

          if (targetOrder >= beforeCount) {
            throw ApiError.badRequest(
              `Ordering must be between 0 and ${beforeCount - 1}.`
            );
          }

          const movingDoc = await model
            .findById(req.params.id)
            .select({ _id: 1 })
            .session(session);

          if (!movingDoc) {
            throw ApiError.notFound(
              "Record not found."
            );
          }

          const currentIndex = records.findIndex(
            (record: any) =>
              String(record._id) === String(movingDoc._id)
          );

          if (currentIndex === -1) {
            throw ApiError.notFound(
              "Record not found in the collection."
            );
          }

          // Prepare the new sequence in memory.
          const reorderedRecords = [...records];

          if (currentIndex !== targetOrder) {
            [
              reorderedRecords[currentIndex],
              reorderedRecords[targetOrder],
            ] = [
              reorderedRecords[targetOrder],
              reorderedRecords[currentIndex],
            ];
          }

          // CHECK 4: A swap must not add or remove records.
          const uniqueIds = new Set(
            reorderedRecords.map(
              (record: any) => String(record._id)
            )
          );

          if (
            reorderedRecords.length !== beforeCount ||
            uniqueIds.size !== beforeCount
          ) {
            throw new Error(
              "Invalid reorder sequence. Collection count would change."
            );
          }

          // Repair all ordering positions and write them.
          await writeDenseOrdering(
            model,
            reorderedRecords,
            session
          );

          // CHECK 5: Verify the database after writing.
          const afterCount = await model
            .countDocuments({})
            .session(session);

          let savedRecords = await getOrderingRecords(
            model,
            session
          );

          // A reorder must preserve the exact count.
          if (
            afterCount !== beforeCount ||
            savedRecords.length !== beforeCount
          ) {
            throw new Error(
              "Collection count changed during reordering."
            );
          }

          // CHECK 6: Every position must be continuous:
          // 0, 1, 2, ... N-1.
          const isDense = savedRecords.every(
            (record: any, index: number) =>
              Number(record.ordering) === index
          );

          // Attempt one repair if positions are inconsistent.
          if (!isDense) {
            await writeDenseOrdering(
              model,
              savedRecords,
              session
            );

            savedRecords = await getOrderingRecords(
              model,
              session
            );
          }

          // Final verification before transaction commit.
          const finalCount = await model
            .countDocuments({})
            .session(session);

          const finalIsValid =
            finalCount === beforeCount &&
            savedRecords.length === beforeCount &&
            savedRecords.every(
              (record: any, index: number) =>
                Number(record.ordering) === index
            );

          if (!finalIsValid) {
            throw new Error(
              "Ordering validation failed. Transaction was cancelled."
            );
          }

          return beforeCount;
        }
      );

      res.json({
        success: true,
        ordering: targetOrder,
        total,
      });
    }
  );
}


/* ============================================================
   MAIN CRUD FACTORY
   ============================================================ */

export function makeCrud(cfg: CrudConfig) {
  const model = cfg.model;

  async function populate(doc: any) {
    await populateDocument(doc, cfg.populate);
  }

  /* ----------------------------------------------------------
     PUBLIC LIST
     ---------------------------------------------------------- */

  const publicList = asyncHandler(
    async (_req: Request, res: Response) => {
      let query = model
        .find({ isPublished: true })
        .sort(cfg.defaultSort as any);

      if (cfg.populate) {
        query = query.populate(cfg.populate);
      }

      const docs = await query;

      res.json(
        docs.map((doc: any) =>
          cfg.serialize(doc, "public")
        )
      );
    }
  );

  /* ----------------------------------------------------------
     PUBLIC GET
     ---------------------------------------------------------- */

  const publicGet = asyncHandler(
    async (req: Request, res: Response) => {
      const doc: any = await resolveBySlug(
        model,
        req.params.id
      );

      if (!doc.isPublished) {
        throw ApiError.notFound("Resource not found.");
      }

      await populate(doc);

      res.json(cfg.serialize(doc, "public"));
    }
  );

  /* ----------------------------------------------------------
     ADMIN LIST
     ---------------------------------------------------------- */

  const adminList = asyncHandler(
    async (req: Request, res: Response) => {
      const {
        q,
        published,
        featured,
        sort,
      } = req.query as Record<string, string>;

      const filter: Record<string, unknown> = {};

      if (q && cfg.searchFields.length) {
        filter.$or = cfg.searchFields.map(
          (field) => ({
            [field]: {
              $regex: q,
              $options: "i",
            },
          })
        );
      }

      const pub = parseBool(published);

      if (pub !== undefined) {
        filter.isPublished = pub;
      }

      const feat = parseBool(featured);

      if (feat !== undefined) {
        filter.featured = feat;
      }

      let sortOption: Record<string, 1 | -1> =
        cfg.defaultSort;

      if (
        sort &&
        cfg.sortableFields?.includes(
          sort.replace(/^-/, "")
        )
      ) {
        sortOption = {
          [sort.replace(/^-/, "")]:
            sort.startsWith("-") ? -1 : 1,
          _id: 1,
        };
      }

      let query = model
        .find(filter)
        .sort(sortOption as any);

      if (cfg.populate) {
        query = query.populate(cfg.populate);
      }

      const docs = await query;

      res.json(
        docs.map((doc: any) =>
          cfg.serialize(doc, "admin")
        )
      );
    }
  );

  /* ----------------------------------------------------------
     ADMIN GET
     ---------------------------------------------------------- */

  const adminGet = asyncHandler(
    async (req: Request, res: Response) => {
      const doc: any = await resolveBySlug(
        model,
        req.params.id
      );

      await populate(doc);

      res.json(cfg.serialize(doc, "admin"));
    }
  );

  /* ----------------------------------------------------------
     ADMIN CREATE
     ---------------------------------------------------------- */

  const adminCreate = asyncHandler(
    async (req: Request, res: Response) => {
      const body: Record<string, any> = {
        ...req.body,
      };

      // Create or generate a unique slug.
      let slug =
        typeof body.slug === "string"
          ? body.slug
          : "";

      if (!slug) {
        slug = await uniqueSlug(
          model,
          slugify(cfg.slugSource(body))
        );
      }

      body.slug = slug;

      // Convert references.
      if (cfg.mapRefs) {
        Object.assign(
          body,
          await cfg.mapRefs(body)
        );
      }

      // Apply resource-specific create fields.
      if (cfg.beforeCreate) {
        Object.assign(
          body,
          await cfg.beforeCreate(body, slug)
        );
      }

      // Ordering is controlled by the backend.
      // New records are always appended.
      delete body.ordering;

      const doc = await withModelTransaction(
        model,
        async (session) => {
          const existingRecords =
            await getOrderingRecords(model, session);

          const existingOrders = existingRecords
            .map((record) => Number(record.ordering))
            .filter(Number.isFinite);

          const maximumExisting = existingOrders.length
            ? Math.max(...existingOrders)
            : -1;

          const nextOrder =
            Math.max(
              maximumExisting,
              existingRecords.length - 1
            ) + 1;

          if (!Number.isSafeInteger(nextOrder)) {
            throw new Error(
              "Unable to generate a safe ordering position."
            );
          }

          const createdDoc = new model({
            ...body,
            ordering: nextOrder,
          });

          await createdDoc.save({ session });

          const reorderedRecords: OrderingRecord[] = [
            ...existingRecords,
            {
              _id: createdDoc._id,
              ordering: nextOrder,
            },
          ];

          await writeDenseOrdering(
            model,
            reorderedRecords,
            session
          );

          return createdDoc;
        }
      );

      if (cfg.afterCreate) {
        await cfg.afterCreate(doc);
      }

      await populate(doc);

      res.status(201).json(
        cfg.serialize(doc, "admin")
      );
    }
  );

  /* ----------------------------------------------------------
     ADMIN UPDATE
     ---------------------------------------------------------- */

  const adminUpdate = asyncHandler(
    async (req: Request, res: Response) => {
      const doc: any = await resolveBySlug(
        model,
        req.params.id
      );

      const body: Record<string, any> = {
        ...req.body,
      };

      // These fields cannot be changed through normal updates.
      delete body.slug;
      delete body._id;
      delete body.ordering;

      if (cfg.mapRefs) {
        Object.assign(
          body,
          await cfg.mapRefs(body)
        );
      }

      // Run the resource-specific update hook.
      const processedBody = cfg.beforeUpdate
        ? await cfg.beforeUpdate(body, doc)
        : body;

      const safeUpdateBody: Record<string, any> = {
        ...processedBody,
      };

      // Enforce the ordering restriction even if a hook
      // accidentally attempts to add ordering again.
      delete safeUpdateBody.ordering;
      delete safeUpdateBody.slug;
      delete safeUpdateBody._id;

      const previousImages = collectImageUrls(
        doc,
        cfg.imageFields
      );

      Object.assign(doc, safeUpdateBody);

      await doc.save();

      if (cfg.afterUpdate) {
        await cfg.afterUpdate(doc);
      }

      if (previousImages.length > 0) {
        const removed = removedImageUrls(
          previousImages,
          collectImageUrls(doc, cfg.imageFields)
        );

        if (removed.length > 0) {
          await cleanupManagedImages(
            removed,
            doc._id
          );
        }
      }

      await populate(doc);

      res.json(cfg.serialize(doc, "admin"));
    }
  );

  /* ----------------------------------------------------------
     PUBLISH / DRAFT
     ---------------------------------------------------------- */

  const setPublished = asyncHandler(
    async (req: Request, res: Response) => {
      const doc: any = await resolveBySlug(
        model,
        req.params.id
      );

      const { isPublished } = req.body as {
        isPublished?: unknown;
      };

      if (typeof isPublished !== "boolean") {
        throw ApiError.badRequest(
          "isPublished must be a boolean."
        );
      }

      doc.isPublished = isPublished;

      await doc.save();
      await populate(doc);

      res.json(cfg.serialize(doc, "admin"));
    }
  );

  /* ----------------------------------------------------------
     ADMIN DELETE
     ---------------------------------------------------------- */

  const adminDelete = asyncHandler(
    async (req: Request, res: Response) => {
      const doc: any = await resolveBySlug(
        model,
        req.params.id
      );

      const slug: string = doc.slug;

      const snapshot = {
        _id: doc._id,
      };

      const previousImages = collectImageUrls(
        doc,
        cfg.imageFields
      );

      // Delete the document and compact ordering
      // in the same transaction.
      await withModelTransaction(
        model,
        async (session) => {
          const currentDoc = await model
            .findById(doc._id)
            .select({ _id: 1 })
            .session(session);

          if (!currentDoc) {
            throw ApiError.notFound(
              "Resource not found."
            );
          }

          const deletion = await model.deleteOne(
            { _id: doc._id },
            { session }
          );

          if (deletion.deletedCount !== 1) {
            throw ApiError.notFound(
              "Resource could not be deleted."
            );
          }

          const remainingRecords =
            await getOrderingRecords(model, session);

          await writeDenseOrdering(
            model,
            remainingRecords,
            session
          );
        }
      );

      try {
        if (cfg.afterDelete) {
          await cfg.afterDelete(slug, snapshot);
        }
      } finally {
        if (previousImages.length > 0) {
          void cleanupManagedImages(
            previousImages
          ).catch((error) => {
            console.warn(
              "[cloudinary] background delete cleanup failed:",
              error instanceof Error
                ? error.message
                : error
            );
          });
        }
      }

      res.status(204).end();
    }
  );

  /* ----------------------------------------------------------
     RETURN HANDLERS
     ---------------------------------------------------------- */

  return {
    publicList,
    publicGet,
    adminList,
    adminGet,
    adminCreate,
    adminUpdate,
    setPublished,
    adminDelete,
  };
}
