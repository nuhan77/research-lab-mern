import { Schema, model, type HydratedDocument } from "mongoose";

export interface IGalleryImage {
  slug: string;
  image: string;
  caption: string;
  ordering: number;
  isPublished: boolean;
}

export type GalleryImageDoc = HydratedDocument<IGalleryImage>;

const GalleryImageSchema = new Schema<IGalleryImage>(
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
    image: { type: String, required: true, trim: true },
    caption: { type: String, default: "", trim: true },
    ordering: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

GalleryImageSchema.index({ isPublished: 1, ordering: 1 });

export const GalleryImage = model<IGalleryImage>("GalleryImage", GalleryImageSchema);
