import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    department: { type: String, required: true },
    date: { type: String, required: true }, // simplified YYYY-MM-DD
    slot: { type: String, required: true }, // time slot
    symptoms: { type: String, required: true },

    aiAdvice: { type: String, default: "" },

    status: { type: String, enum: ["pending","approved","cancelled"], default: "pending" },
    doctorNotes: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", schema);
