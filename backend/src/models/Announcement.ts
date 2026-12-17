import { Schema, model, Types, type HydratedDocument } from "mongoose";

/**
 * A news / announcement item. Public route: /news-and-events/:slug where
 * `slug` is the immutable URL identifier. `code` is the stable internal id
 * that the frontend uses as `item.id` (React key only).
 *
 * Relationships are stored as ObjectId refs and serialized back to slugs.
 */
export interface IAnnouncement {
  code: string; // internal stable id, exposed as `id` in the API
  slug: string; // immutable URL identifier
  title: string;
  category: string;
  date: Date;
  author: string;
  shortDescription: string;
  content: string; // rich HTML (rendered via dangerouslySetInnerHTML)
  featured: boolean;

  // Reserved image URL fields.
  image: string;
  coverImage: string;

  tags: string[];

  relatedProjects: Types.ObjectId[];
  relatedPublications: Types.ObjectId[];
  relatedPeople: Types.ObjectId[];
  relatedResearchAreas: Types.ObjectId[];

  ordering: number;
  isPublished: boolean;
}

export type AnnouncementDoc = HydratedDocument<IAnnouncement>;

const AnnouncementSchema = new Schema<IAnnouncement>(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      index: true,
    },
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
    category: { type: String, default: "", index: true },
    date: { type: Date, required: true },
    author: { type: String, default: "" },
    shortDescription: { type: String, default: "" },
    content: { type: String, default: "" },
    featured: { type: Boolean, default: false },

    image: { type: String, default: "" },
    coverImage: { type: String, default: "" },

    tags: { type: [String], default: [] },

    relatedProjects: [{ type: Schema.Types.ObjectId, ref: "Project" }],
    relatedPublications: [{ type: Schema.Types.ObjectId, ref: "Publication" }],
    relatedPeople: [{ type: Schema.Types.ObjectId, ref: "TeamMember" }],
    relatedResearchAreas: [{ type: Schema.Types.ObjectId, ref: "ResearchArea" }],

    ordering: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

AnnouncementSchema.index({ isPublished: 1, date: -1 });

export const Announcement = model<IAnnouncement>("Announcement", AnnouncementSchema);

export const newsCategories = [
  "Research",
  "Publications",
  "Awards",
  "Conferences",
  "Events",
  "Student Achievements",
  "Collaborations",
];
