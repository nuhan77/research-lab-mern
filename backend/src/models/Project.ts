import { Schema, model, Types, type HydratedDocument } from "mongoose";

/**
 * A research project. Public route: /projects/:projectId where :projectId
 * is the `slug` (e.g. "project-1"). The frontend's Project type is matched
 * 1:1 by the serializer (see utils/serialize.ts) so components keep working
 * unchanged.
 */
export type ProjectStatus = "Ongoing" | "Completed" | "Planned";

export interface IProject {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  /** Research area reference. The serializer exposes the area's slug so the
   *  frontend can link to /research/:areaId. */
  researchArea?: Types.ObjectId | null;
  status: ProjectStatus;
  startDate: Date;
  endDate?: Date;
  /** Populated to the person's name for the API; the frontend expects a string. */
  supervisor?: Types.ObjectId | null;
  teamMembers: Types.ObjectId[];
  objectives: string[];
  technologies: string[];
  outcomes: string[];
  funding: string;
  fundingAmount: string;
  publications: Types.ObjectId[];

  // Reserved image URL fields (no upload pipeline in this phase).
  thumbnail: string;
  images: string[];

  featured: boolean;
  ordering: number;
  isPublished: boolean;
}

export type ProjectDoc = HydratedDocument<IProject>;

const ProjectSchema = new Schema<IProject>(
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
    shortDescription: { type: String, default: "" },
    description: { type: String, default: "" },
    category: { type: String, default: "", index: true },
    researchArea: {
      type: Schema.Types.ObjectId,
      ref: "ResearchArea",
      default: null,
      index: true,
    },
    status: {
      type: String,
      enum: ["Ongoing", "Completed", "Planned"],
      default: "Ongoing",
      index: true,
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    supervisor: { type: Schema.Types.ObjectId, ref: "TeamMember", default: null },
    teamMembers: [{ type: Schema.Types.ObjectId, ref: "TeamMember" }],
    objectives: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    outcomes: { type: [String], default: [] },
    funding: { type: String, default: "" },
    fundingAmount: { type: String, default: "" },
    publications: [{ type: Schema.Types.ObjectId, ref: "Publication" }],

    thumbnail: { type: String, default: "" },
    images: { type: [String], default: [] },

    featured: { type: Boolean, default: false },
    ordering: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

ProjectSchema.index({ isPublished: 1, ordering: 1 });

export const Project = model<IProject>("Project", ProjectSchema);
