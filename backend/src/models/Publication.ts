import { Schema, model, Types, type HydratedDocument } from "mongoose";

/**
 * A publication. Public route: /publications/:pubId where :pubId is the
 * `slug` (e.g. "pub-1").
 *
 * Relationships are stored as real ObjectId refs and converted back to
 * slugs by the serializer, matching the frontend's Publication type.
 */
export type PublicationType =
  | "Journal Article"
  | "Conference Paper"
  | "Book Chapter"
  | "Conference Proceedings"
  | "Patent"
  | "Technical Report"
  | "Thesis"
  | string;

export interface IPublication {
  slug: string;
  title: string;
  authors: Types.ObjectId[];
  journal: string;
  year: number;
  type: PublicationType;
  volume: string;
  issue: string;
  pages: string;
  doi: string;
  additionalInformation: string;
  abstract: string;
  keywords: string[];
  pdfAvailable: boolean;

  // Reserved document / PDF URL fields (no upload pipeline in this phase).
  pdfUrl: string;
  documentUrl: string;

  featured: boolean;

  researchArea?: Types.ObjectId | null;
  projectId?: Types.ObjectId | null;
  relatedPublications: Types.ObjectId[];

  ordering: number;
  isPublished: boolean;
}

export type PublicationDoc = HydratedDocument<IPublication>;

const PublicationSchema = new Schema<IPublication>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      index: true,
      lowercase: true,
      trim: true,
    },
    title: { type: String, required: true, trim: true },
    authors: { type: [{ type: Schema.Types.ObjectId, ref: "TeamMember" }], default: [] },
    journal: { type: String, default: "" },
    year: { type: Number, required: true },
    type: { type: String, default: "Journal Article" },
    volume: { type: String, default: "" },
    issue: { type: String, default: "" },
    pages: { type: String, default: "" },
    doi: { type: String, default: "" },
    additionalInformation: { type: String, default: "" },
    abstract: { type: String, default: "" },
    keywords: { type: [String], default: [] },
    pdfAvailable: { type: Boolean, default: false },

    pdfUrl: { type: String, default: "" },
    documentUrl: { type: String, default: "" },

    featured: { type: Boolean, default: false },

    researchArea: {
      type: Schema.Types.ObjectId,
      ref: "ResearchArea",
      default: null,
      index: true,
    },
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      default: null,
      index: true,
    },
    relatedPublications: {
      type: [{ type: Schema.Types.ObjectId, ref: "Publication" }],
      default: [],
      index: true,
    },

    ordering: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

PublicationSchema.index({ isPublished: 1, year: -1, ordering: 1 });

export const Publication = model<IPublication>("Publication", PublicationSchema);

export const publicationTypes = [
  "Journal Article",
  "Conference Paper",
  "Book Chapter",
  "Conference Proceedings",
  "Patent",
  "Technical Report",
  "Thesis",
];
