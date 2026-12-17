import { Schema, model, type HydratedDocument } from "mongoose";

export interface IAbout {
  mission: string;
  vision: string;
  philosophy: string;
  history: string;

  // Optional hero / lead visual URL (no upload pipeline in this phase).
  image: string;
  coverImage: string;

  // Freeform ordered timeline of milestones rendered on the About page.
  timeline: {
    year: string;
    title: string;
    description: string;
  }[];

  // Highlights shown as stat cards on the About page.
  highlights: {
    label: string;
    value: string;
  }[];

  isPublished: boolean;
}

export type AboutDoc = HydratedDocument<IAbout>;

const TimelineItemSchema = new Schema(
  {
    year: { type: String, default: "", trim: true },
    title: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const HighlightSchema = new Schema(
  {
    label: { type: String, default: "", trim: true },
    value: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const AboutSchema = new Schema<IAbout>(
  {
    mission: { type: String, default: "" },
    vision: { type: String, default: "" },
    philosophy: { type: String, default: "" },
    history: { type: String, default: "" },

    image: { type: String, default: "" },
    coverImage: { type: String, default: "" },

    timeline: { type: [TimelineItemSchema], default: [] },
    highlights: { type: [HighlightSchema], default: [] },

    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const About = model<IAbout>("About", AboutSchema);
