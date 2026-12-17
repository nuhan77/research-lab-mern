import { Schema, model, Types, type HydratedDocument } from "mongoose";

/**
 * A research area (from research-areas.json). The public route is
 * /research/:areaId where :areaId is the `slug`.
 *
 * Relationships (projects, publications, team members) are stored as
 * ObjectId refs and kept in sync with the canonical fields on the related
 * documents (Project.researchArea, Publication.researchArea, ...).
 */
export interface IResearchArea {
  slug: string;
  name: string;
  svg: string; // key into the frontend research-icons set
  shortDescription: string;
  keywords: string[];
  images: string[]; // reserved image URL fields
  coverImage: string;
  description: string;
  researchObjectives: string[];
  problemsAddressed: string[];

  relatedPublications: Types.ObjectId[];
  publicationsCount: number;
  publicationsReference: string;
  relatedProjects: Types.ObjectId[];
  projectsCount: number;
  projectsReference: string;
  teamMembers: Types.ObjectId[];

  featured: boolean;
  ordering: number;
  isPublished: boolean;
}

export type ResearchAreaDoc = HydratedDocument<IResearchArea>;

const ResearchAreaSchema = new Schema<IResearchArea>(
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
    name: { type: String, required: true, trim: true },
    svg: { type: String, default: "innovation" },
    shortDescription: { type: String, default: "" },
    keywords: { type: [String], default: [] },
    images: { type: [String], default: [] },
    coverImage: { type: String, default: "" },
    description: { type: String, default: "" },
    researchObjectives: { type: [String], default: [] },
    problemsAddressed: { type: [String], default: [] },

    relatedPublications: [{ type: Schema.Types.ObjectId, ref: "Publication" }],
    publicationsCount: { type: Number, default: 0 },
    publicationsReference: { type: String, default: "/publications" },
    relatedProjects: [{ type: Schema.Types.ObjectId, ref: "Project" }],
    projectsCount: { type: Number, default: 0 },
    projectsReference: { type: String, default: "/projects" },
    teamMembers: [{ type: Schema.Types.ObjectId, ref: "TeamMember" }],

    featured: { type: Boolean, default: false },
    ordering: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const ResearchArea = model<IResearchArea>("ResearchArea", ResearchAreaSchema);
