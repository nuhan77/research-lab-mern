import { Schema, model, type HydratedDocument } from "mongoose";

export interface IAffiliation {
  name: string;
  type: string;
  logo: string; // image URL / public path
}

export interface ISocialLink {
  name: string;
  url: string;
}

export interface ISiteSettings {
  name: string;
  university: string;
  department: string;
  pi: string;
  location: string;
  established: number;
  email: string;
  phone: string;
  address: string;
  website: string;

  stats: {
    researchers: number;
    publications: number;
    projects: number;
    collaborations: number;
    mscGraduates: number;
    patents: number;
  };

  affiliations: IAffiliation[];
  socialLinks: ISocialLink[];
  disclaimer: string;

  // Reserved image / logo URL fields (no upload pipeline in this phase).
  logoUrl: string;
  faviconUrl: string;
  ogImage: string;

  // SEO
  metaTitle: string;
  metaDescription: string;

  isPublished: boolean;
}

export type SiteSettingsDoc = HydratedDocument<ISiteSettings>;

const StatsSchema = new Schema(
  {
    researchers: { type: Number, default: 0 },
    publications: { type: Number, default: 0 },
    projects: { type: Number, default: 0 },
    collaborations: { type: Number, default: 0 },
    mscGraduates: { type: Number, default: 0 },
    patents: { type: Number, default: 0 },
  },
  { _id: false }
);

const AffiliationSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    type: { type: String, default: "", trim: true },
    logo: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const SocialLinkSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    name: { type: String, required: true, trim: true },
    university: { type: String, default: "", trim: true },
    department: { type: String, default: "", trim: true },
    pi: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    established: { type: Number, default: 0 },
    email: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    address: { type: String, default: "", trim: true },
    website: { type: String, default: "", trim: true },

    stats: { type: StatsSchema, default: () => ({}) },
    affiliations: { type: [AffiliationSchema], default: [] },
    socialLinks: { type: [SocialLinkSchema], default: [] },
    disclaimer: { type: String, default: "" },

    logoUrl: { type: String, default: "" },
    faviconUrl: { type: String, default: "" },
    ogImage: { type: String, default: "" },

    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },

    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const SiteSettings = model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
