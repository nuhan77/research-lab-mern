import { Schema, model, type HydratedDocument, type Model } from "mongoose";

export interface IAdmin {
  name: string;
  email: string;
  passwordHash: string;
  role: "superadmin" | "admin";
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type AdminDoc = HydratedDocument<IAdmin>;
export type AdminModel = Model<IAdmin, {}, {}>;

const AdminSchema = new Schema<IAdmin>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // Hashed with bcrypt. select:false keeps it out of default queries.
    passwordHash: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ["superadmin", "admin"],
      default: "admin",
    },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

export const Admin: AdminModel = model<IAdmin>("Admin", AdminSchema);
