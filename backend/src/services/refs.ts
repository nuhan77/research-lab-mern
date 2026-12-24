import { Types } from "mongoose";
import { TeamMember } from "../models/TeamMember";
import { Project } from "../models/Project";
import { Publication } from "../models/Publication";
import { ResearchArea } from "../models/ResearchArea";
import { Announcement } from "../models/Announcement";
import { HomeContent } from "../models/HomeContent";
import { ApiError } from "../utils/errors";

/**
 * Slugs are what the admin UI works with (they are the stable public ids).
 * The database stores ObjectId refs; these helpers convert between the two
 * and keep referential integrity (including ResearchArea links) in sync
 * when documents are created, updated or deleted.
 */

async function idsOfSlug(
  model: { find(q: unknown, select?: string): Promise<{ slug: string; _id: Types.ObjectId }[]> },
  slugs: string[]
): Promise<Types.ObjectId[]> {
  if (!slugs.length) return [];
  const docs = await model.find({ slug: { $in: slugs } }, "slug");
  const bySlug = new Map(docs.map((d) => [d.slug, d]));
  const unknown = slugs.filter((s) => !bySlug.has(s));
  if (unknown.length) {
    throw ApiError.badRequest(
      `Unknown slug${unknown.length > 1 ? "s" : ""}: ${unknown.join(", ")}`,
      "unknown_ref",
      unknown
    );
  }
  return slugs.map((s) => bySlug.get(s)!._id);
}

export async function teamMemberIds(values: string[]): Promise<Types.ObjectId[]> {
  if (!values.length) return [];
  const docs = await TeamMember.find(
    { $or: [{ slug: { $in: values } }, { name: { $in: values } }] },
    "slug name"
  );
  const byKey = new Map<string, Types.ObjectId>();
  for (const d of docs) {
    byKey.set(d.slug, d._id);
    if ((d as any).name) byKey.set((d as any).name, d._id);
  }
  const unknown = values.filter((v) => !byKey.has(v));
  if (unknown.length) {
    throw ApiError.badRequest(
      `Unknown person${unknown.length > 1 ? "s" : ""}: ${unknown.join(", ")}`,
      "unknown_ref",
      unknown
    );
  }
  return values.map((v) => byKey.get(v)!);
}
export const projectIds = (slugs: string[]) => idsOfSlug(Project, slugs);
export const publicationIds = (slugs: string[]) => idsOfSlug(Publication, slugs);
export const researchAreaIds = (slugs: string[]) =>
  idsOfSlug(ResearchArea, slugs);

export interface PersonRefInput {
  supervisor?: string | null;
  supervisedStudents?: string[];
}
export interface ProjectRefInput {
  supervisor?: string | null;
  teamMembers?: string[];
  publications?: string[];
  researchArea?: string | null;
}
export interface AreaRefInput {
  teamMembers?: string[];
  relatedProjects?: string[];
  relatedPublications?: string[];
}
export interface PublicationRefInput {
  researchArea?: string | null;
  projectId?: string | null;
  relatedPublications?: string[];
  authors?: string[]; // array of TeamMember slugs
}
export interface NewsRefInput {
  relatedProjects?: string[];
  relatedPublications?: string[];
  relatedPeople?: string[];
  relatedResearchAreas?: string[];
}

export type PersonRefMapped = {
  supervisor?: Types.ObjectId | null;
  supervisedStudents?: Types.ObjectId[];
};
export type ProjectRefMapped = {
  supervisor?: Types.ObjectId | null;
  teamMembers?: Types.ObjectId[];
  publications?: Types.ObjectId[];
  researchArea?: Types.ObjectId | null;
};
export type AreaRefMapped = {
  teamMembers?: Types.ObjectId[];
  relatedProjects?: Types.ObjectId[];
  relatedPublications?: Types.ObjectId[];
};
export type PublicationRefMapped = {
  researchArea?: Types.ObjectId | null;
  projectId?: Types.ObjectId | null;
  relatedPublications?: Types.ObjectId[];
  authors?: Types.ObjectId[];
};
export type NewsRefMapped = {
  relatedProjects?: Types.ObjectId[];
  relatedPublications?: Types.ObjectId[];
  relatedPeople?: Types.ObjectId[];
  relatedResearchAreas?: Types.ObjectId[];
};

/** Convert slug-string refs into ObjectId refs, validating that each
 *  referenced slug exists. Unknown slugs produce a 400 with the list.
 *  Empty arrays are written through so clearing a list actually persists. */
export async function mapPersonRefs(
  input: PersonRefInput
): Promise<PersonRefMapped> {
  const ids: PersonRefMapped = {};
  if (input.supervisor !== undefined)
    ids.supervisor = input.supervisor
      ? (await teamMemberIds([input.supervisor]))[0]
      : null;
  if (input.supervisedStudents !== undefined)
    ids.supervisedStudents = await teamMemberIds(input.supervisedStudents);
  return ids;
}

export async function mapProjectRefs(
  input: ProjectRefInput
): Promise<ProjectRefMapped> {
  const ids: ProjectRefMapped = {};
  if (input.supervisor !== undefined)
    ids.supervisor = input.supervisor
      ? (await teamMemberIds([input.supervisor]))[0]
      : null;
  if (input.teamMembers !== undefined)
    ids.teamMembers = await teamMemberIds(input.teamMembers);
  if (input.publications !== undefined)
    ids.publications = await publicationIds(input.publications);
  if (input.researchArea !== undefined)
    ids.researchArea = input.researchArea
      ? (await researchAreaIds([input.researchArea]))[0]
      : null;
  return ids;
}

export async function mapAreaRefs(
  input: AreaRefInput
): Promise<AreaRefMapped> {
  const ids: AreaRefMapped = {};
  if (input.teamMembers !== undefined)
    ids.teamMembers = await teamMemberIds(input.teamMembers);
  if (input.relatedProjects !== undefined)
    ids.relatedProjects = await projectIds(input.relatedProjects);
  if (input.relatedPublications !== undefined)
    ids.relatedPublications = await publicationIds(input.relatedPublications);
  return ids;
}

export async function mapPublicationRefs(
  input: PublicationRefInput
): Promise<PublicationRefMapped> {
  const ids: PublicationRefMapped = {};
  if (input.researchArea !== undefined)
    ids.researchArea = input.researchArea
      ? (await researchAreaIds([input.researchArea]))[0]
      : null;
  if (input.projectId !== undefined)
    ids.projectId = input.projectId
      ? (await projectIds([input.projectId]))[0]
      : null;
  if (input.relatedPublications !== undefined)
    ids.relatedPublications = await publicationIds(input.relatedPublications);
  if (input.authors !== undefined)
    ids.authors = await teamMemberIds(input.authors);
  return ids;
}

export async function mapNewsRefs(
  input: NewsRefInput
): Promise<NewsRefMapped> {
  const ids: NewsRefMapped = {};
  if (input.relatedProjects !== undefined)
    ids.relatedProjects = await projectIds(input.relatedProjects);
  if (input.relatedPublications !== undefined)
    ids.relatedPublications = await publicationIds(input.relatedPublications);
  if (input.relatedPeople !== undefined)
    ids.relatedPeople = await teamMemberIds(input.relatedPeople);
  if (input.relatedResearchAreas !== undefined)
    ids.relatedResearchAreas = await researchAreaIds(input.relatedResearchAreas);
  return ids;
}

function toObjectId(value: unknown): Types.ObjectId | null {
  if (!value) return null;
  if (value instanceof Types.ObjectId) return value;
  if (typeof value === "object") {
    const obj = value as { _id?: unknown; _bsontype?: string };
    if (obj._id) return toObjectId(obj._id);
    if (obj._bsontype === "ObjectId") return new Types.ObjectId(String(value));
  }
  if (typeof value === "string" && Types.ObjectId.isValid(value)) {
    return new Types.ObjectId(value);
  }
  return null;
}

/**
 * Recompute every ResearchArea's relatedProjects / relatedPublications and
 * counts from the canonical Project.researchArea / Publication.researchArea
 * references. Called after any project or publication mutation.
 */
export async function syncResearchAreaLinks(): Promise<void> {
  const areas = await ResearchArea.find().select("_id").lean();
  if (areas.length === 0) return;
  const areaIds = areas.map((a) => a._id);

  // Two grouped aggregations replace the former 2-queries-per-area loop.
  const [projectGroups, publicationGroups] = await Promise.all([
    Project.aggregate<{ _id: Types.ObjectId; ids: Types.ObjectId[] }>([
      { $match: { researchArea: { $in: areaIds } } },
      { $sort: { ordering: 1 } },
      { $group: { _id: "$researchArea", ids: { $push: "$_id" } } },
    ]),
    Publication.aggregate<{ _id: Types.ObjectId; ids: Types.ObjectId[] }>([
      { $match: { researchArea: { $in: areaIds } } },
      { $sort: { ordering: 1 } },
      { $group: { _id: "$researchArea", ids: { $push: "$_id" } } },
    ]),
  ]);

  const projectsByArea = new Map(projectGroups.map((g) => [String(g._id), g.ids]));
  const publicationsByArea = new Map(
    publicationGroups.map((g) => [String(g._id), g.ids ?? []])
  );

  // One bulk write updates every area at once.
  await ResearchArea.bulkWrite(
    areas.map((area) => {
      const key = String(area._id);
      const relatedProjects = projectsByArea.get(key) ?? [];
      const relatedPublications = publicationsByArea.get(key) ?? [];
      return {
        updateOne: {
          filter: { _id: area._id },
          update: {
            $set: {
              relatedProjects,
              projectsCount: relatedProjects.length,
              relatedPublications,
              publicationsCount: relatedPublications.length,
            },
          },
        },
      };
    }),
    { ordered: false }
  );
}

/**
 * When a research area is saved with relatedProjects / relatedPublications,
 * propagate those selections to the child documents so both directions of
 * the relationship stay in sync.
 */
export async function applyAreaRelations(
  areaId: Types.ObjectId,
  relatedProjects?: unknown[],
  relatedPublications?: unknown[]
): Promise<void> {
  if (relatedProjects !== undefined) {
    const ids = relatedProjects
      .map((p) => toObjectId(p))
      .filter((id): id is Types.ObjectId => Boolean(id));
    await Project.updateMany(
      { _id: { $in: ids } },
      { $set: { researchArea: areaId } }
    );
    await Project.updateMany(
      { researchArea: areaId, _id: { $nin: ids } },
      { $unset: { researchArea: 1 } }
    );
  }

  if (relatedPublications !== undefined) {
    const ids = relatedPublications
      .map((p) => toObjectId(p))
      .filter((id): id is Types.ObjectId => Boolean(id));
    await Publication.updateMany(
      { _id: { $in: ids } },
      { $set: { researchArea: areaId } }
    );
    await Publication.updateMany(
      { researchArea: areaId, _id: { $nin: ids } },
      { $unset: { researchArea: 1 } }
    );
  }
}

/**
 * Migrate legacy slug/hex-string references (from older schemas) into real
 * ObjectId refs and drop empty-string placeholders. Idempotent.
 */
export async function normalizeLegacyReferences(): Promise<void> {
  const [areas, projects, publications, people] = await Promise.all([
    ResearchArea.find().select("_id slug"),
    Project.find().select("_id slug"),
    Publication.find().select("_id slug"),
    TeamMember.find().select("_id slug name"),
  ]);

  const makeRefMap = (docs: { _id: Types.ObjectId; slug: string }[]) => {
    const map = new Map<string, Types.ObjectId>();
    for (const d of docs) {
      map.set(d.slug, d._id);
      map.set(String(d._id), d._id);
    }
    return map;
  };

  const areaMap = makeRefMap(areas);
  const projectMap = makeRefMap(projects);
  const publicationMap = makeRefMap(publications);
  const peopleMap = makeRefMap(people);
  // Legacy publication authors stored full display names; map those too so
  // migrating old data resolves to the right person instead of dropping them.
  for (const d of people) {
    if (d.name) peopleMap.set(d.name, d._id);
  }
  const projectCollection = Project.collection as any;
  const publicationCollection = Publication.collection as any;
  const announcementCollection = Announcement.collection as any;

  // Legacy string single refs on Project / Publication.
  for (const doc of await projectCollection.find({}).toArray()) {
    const value = doc.researchArea;
    if (value === "" || (typeof value === "string" && !areaMap.has(value))) {
      await projectCollection.updateOne({ _id: doc._id }, { $unset: { researchArea: 1 } });
    } else if (typeof value === "string" && areaMap.has(value)) {
      await projectCollection.updateOne(
        { _id: doc._id },
        { $set: { researchArea: areaMap.get(value) } }
      );
    }
  }

  for (const doc of await publicationCollection.find({}).toArray()) {
    const updates: Record<string, unknown> = {};
    const unsets: Record<string, 1> = {};
    for (const [field, map] of [
      ["researchArea", areaMap],
      ["projectId", projectMap],
      ["authors", peopleMap],
    ] as const) {
      const value = doc[field];
      if (typeof value === "string") {
        if (map.has(value)) updates[field] = map.get(value);
        else if (value === "" || !Types.ObjectId.isValid(value)) unsets[field] = 1;
        else if (Types.ObjectId.isValid(value)) updates[field] = new Types.ObjectId(value);
      } else if (Array.isArray(value)) {
        // Convert legacy array of name-strings to ObjectId refs
        const converted: Types.ObjectId[] = [];
        for (const item of value) {
          if (typeof item === "string") {
            const mapped = map.get(item);
            if (mapped) converted.push(mapped);
            else if (Types.ObjectId.isValid(item)) converted.push(new Types.ObjectId(item));
            // else drop unrecognized names (could be external co-authors)
          } else if (Types.ObjectId.isValid(item)) {
            converted.push(new Types.ObjectId(item));
          }
        }
        if (converted.length) updates.authors = converted;
        else unsets.authors = 1;
      }
    }
    if (Object.keys(updates).length || Object.keys(unsets).length) {
      await publicationCollection.updateOne(
        { _id: doc._id },
        {
          ...(Object.keys(updates).length ? { $set: updates } : {}),
          ...(Object.keys(unsets).length ? { $unset: unsets } : {}),
        }
      );
    }
  }

  // Legacy string arrays on Announcement.
  const newsDocs = await announcementCollection.find({}).toArray();
  for (const doc of newsDocs) {
    const updates: Record<string, unknown> = {};
    for (const [field, map] of [
      ["relatedProjects", projectMap],
      ["relatedPublications", publicationMap],
      ["relatedPeople", peopleMap],
      ["relatedResearchAreas", areaMap],
    ] as const) {
      const arr: unknown[] = Array.isArray(doc[field]) ? doc[field] : [];
      if (!arr.length) continue;
      let changed = false;
      const converted: Types.ObjectId[] = [];
      for (const item of arr) {
        if (typeof item === "string") {
          changed = true;
          const mapped = map.get(item);
          if (mapped) converted.push(mapped);
          else if (Types.ObjectId.isValid(item)) converted.push(new Types.ObjectId(item));
        } else {
          const oid = toObjectId(item);
          if (oid) converted.push(oid);
        }
      }
      if (changed) updates[field] = converted;
    }
    if (Object.keys(updates).length) {
      await announcementCollection.updateOne(
        { _id: doc._id },
        { $set: updates }
      );
    }
  }
}

// ── Cascade cleanup when a referenced document is deleted ──

export async function cleanupOnPersonDelete(
  slug: string,
  snapshot?: { _id?: Types.ObjectId }
): Promise<void> {
  const id = snapshot?._id ?? (await TeamMember.findOne({ slug }).select("_id"))?._id;
  if (!id) return;

  await Promise.all([
    TeamMember.updateMany({ supervisor: id }, { $unset: { supervisor: 1 } }),
    TeamMember.updateMany(
      { supervisedStudents: id },
      { $pull: { supervisedStudents: id } }
    ),
    Project.updateMany({ supervisor: id }, { $set: { supervisor: null } }),
    Project.updateMany({ teamMembers: id }, { $pull: { teamMembers: id } }),
    ResearchArea.updateMany({ teamMembers: id }, { $pull: { teamMembers: id } }),
    // A deleted person must not linger in publication author lists.
    Publication.updateMany({ authors: id }, { $pull: { authors: id } }),
    Announcement.updateMany(
      { relatedPeople: id },
      { $pull: { relatedPeople: id } }
    ),
  ]);
}

export async function cleanupOnProjectDelete(
  slug: string,
  snapshot?: { _id?: Types.ObjectId }
): Promise<void> {
  const id = snapshot?._id ?? (await Project.findOne({ slug }).select("_id"))?._id;

  if (id) {
    await Promise.all([
      Publication.updateMany({ projectId: id }, { $unset: { projectId: 1 } }),
      Announcement.updateMany(
        { relatedProjects: id },
        { $pull: { relatedProjects: id } }
      ),
    ]);
  }
  await Promise.all([
    HomeContent.updateMany(
      { featuredProjects: slug },
      { $pull: { featuredProjects: slug } }
    ),
    // Recompute area links after the project document itself is gone.
    syncResearchAreaLinks(),
  ]);
}

export async function cleanupOnPublicationDelete(
  slug: string,
  snapshot?: { _id?: Types.ObjectId }
): Promise<void> {
  const id = snapshot?._id ?? (await Publication.findOne({ slug }).select("_id"))?._id;

  if (id) {
    await Promise.all([
      Project.updateMany(
        { publications: id },
        { $pull: { publications: id } }
      ),
      Announcement.updateMany(
        { relatedPublications: id },
        { $pull: { relatedPublications: id } }
      ),
      Publication.updateMany(
        { relatedPublications: id },
        { $pull: { relatedPublications: id } }
      ),
    ]);
  }
  await Promise.all([
    HomeContent.updateMany(
      { featuredPublications: slug },
      { $pull: { featuredPublications: slug } }
    ),
    syncResearchAreaLinks(),
  ]);
}

export async function cleanupOnAreaDelete(
  slug: string,
  snapshot?: { _id?: Types.ObjectId }
): Promise<void> {
  const id = snapshot?._id ?? (await ResearchArea.findOne({ slug }).select("_id"))?._id;

  if (id) {
    await Promise.all([
      Publication.updateMany(
        { researchArea: id },
        { $unset: { researchArea: 1 } }
      ),
      Project.updateMany(
        { researchArea: id },
        { $unset: { researchArea: 1 } }
      ),
      Announcement.updateMany(
        { relatedResearchAreas: id },
        { $pull: { relatedResearchAreas: id } }
      ),
    ]);
  }
  await HomeContent.updateMany(
    { featuredResearchAreas: slug },
    { $pull: { featuredResearchAreas: slug } }
  );
}
