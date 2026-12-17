import { Schema, model, Types, type HydratedDocument } from "mongoose";

/**
 * A lab member (faculty, student, alumni). The `slug` field carries the
 * stable public id used by the website routes (e.g. /people/member-3).
 * It is immutable once the document exists so cross-references from
 * projects, publications, news and research areas never break.
 */
export interface IEducationEntry {
  degree: string;
  institution: string;
  year: number;
  status?: string; // e.g. "Expected"
}

export interface IExperienceEntry {
  role: string;
  institution: string;
  period: string;
}

export interface ITeamMember {
  slug: string;
  name: string;
  position: string;
  category: string; // e.g. "Principal Investigator", "Master's Students"
  email: string;
  phone: string;
  office: string;
  biography: string;
  researchInterests: string[];
  education: IEducationEntry[];
  experience: IExperienceEntry[];
  awards: string[];

  // Academic / professional profile links.
  googleScholar: string;
  orcid: string;
  researchGate: string;
  linkedin: string;
  github: string;
  website: string;
  facebook: string;
  instagram: string;
  youtube: string;
  whatsapp: string;
  telegram: string;

  // Reserved image URL field (no upload pipeline in this phase).
  image: string;

  joinedDate: Date;
  isActive: boolean;
  isAlumni: boolean;
  graduationDate?: Date;
  currentPosition?: string;
  featured: boolean;

  // Relationships (ObjectId refs, populated on the API side).
  supervisor?: Types.ObjectId;
  supervisedStudents: Types.ObjectId[];

  ordering: number;
  isPublished: boolean;
}

export type TeamMemberDoc = HydratedDocument<ITeamMember>;

const EducationSchema = new Schema(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, default: "", trim: true },
    year: { type: Number, default: 0 },
    status: { type: String, default: "" },
  },
  { _id: false }
);

const ExperienceSchema = new Schema(
  {
    role: { type: String, required: true, trim: true },
    institution: { type: String, default: "", trim: true },
    period: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const TeamMemberSchema = new Schema<ITeamMember>(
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
    position: { type: String, default: "", trim: true },
    category: { type: String, required: true, trim: true, index: true },
    email: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    office: { type: String, default: "", trim: true },
    biography: { type: String, default: "" },
    researchInterests: { type: [String], default: [] },
    education: { type: [EducationSchema], default: [] },
    experience: { type: [ExperienceSchema], default: [] },
    awards: { type: [String], default: [] },

    googleScholar: { type: String, default: "" },
    orcid: { type: String, default: "" },
    researchGate: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    github: { type: String, default: "" },
    website: { type: String, default: "" },
    facebook: { type: String, default: "" },
    instagram: { type: String, default: "" },
    youtube: { type: String, default: "" },
    whatsapp: { type: String, default: "" },
    telegram: { type: String, default: "" },

    image: { type: String, default: "" },

    joinedDate: { type: Date, default: new Date() },
    isActive: { type: Boolean, default: true },
    isAlumni: { type: Boolean, default: false },
    graduationDate: { type: Date },
    currentPosition: { type: String, default: "" },
    featured: { type: Boolean, default: false },

    supervisor: { type: Schema.Types.ObjectId, ref: "TeamMember", default: undefined },
    supervisedStudents: [{ type: Schema.Types.ObjectId, ref: "TeamMember" }],

    ordering: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

TeamMemberSchema.index({ isPublished: 1, ordering: 1, category: 1 });

export const TeamMember = model<ITeamMember>("TeamMember", TeamMemberSchema);
