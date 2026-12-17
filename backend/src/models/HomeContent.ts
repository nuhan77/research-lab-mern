import { Schema, model, type HydratedDocument } from "mongoose";

export interface IHomeContent {
  // Hero copy overrides (blank = keep the hardcoded defaults in Home.tsx)
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage: string;

  // Embedded video / demo, if any.
  videoUrl: string;

  // Curated picks (slugs of the referenced collections). Empty = auto-derive
  // from the published lists on the frontend, exactly like today.
  featuredResearchAreas: string[];
  featuredProjects: string[];
  featuredPublications: string[];
  latestNews: string[];

  // "Join the lab" callout block on the home page.
  calloutTitle: string;
  calloutDescription: string;
  calloutButtonLabel: string;
  calloutButtonLink: string;

  isPublished: boolean;
}

export type HomeContentDoc = HydratedDocument<IHomeContent>;

const HomeContentSchema = new Schema<IHomeContent>(
  {
    heroTitle: { type: String, default: "" },
    heroSubtitle: { type: String, default: "" },
    heroDescription: { type: String, default: "" },
    heroImage: { type: String, default: "" },

    videoUrl: { type: String, default: "" },

    featuredResearchAreas: { type: [String], default: [] },
    featuredProjects: { type: [String], default: [] },
    featuredPublications: { type: [String], default: [] },
    latestNews: { type: [String], default: [] },

    calloutTitle: { type: String, default: "" },
    calloutDescription: { type: String, default: "" },
    calloutButtonLabel: { type: String, default: "" },
    calloutButtonLink: { type: String, default: "" },

    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const HomeContent = model<IHomeContent>("HomeContent", HomeContentSchema);
