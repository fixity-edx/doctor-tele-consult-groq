import mongoose from "mongoose";

/**
 * Roles:
 * - admin: platform admin
 * - doctor: approve/cancel appointments
 * - user: patient
 */
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin","doctor","user"], default: "user" },
  },
  { timestamps: true }
);

export default mongoose.model("User", schema);
