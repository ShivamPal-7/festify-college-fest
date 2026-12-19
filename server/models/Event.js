import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Cultural", "Technical", "Sports", "Gaming", "Creative"],
      default: "Cultural",
    },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    venue: { type: String, required: true },
    imageUrl: { type: String, default: "" },
    fee: { type: Number, default: 0, min: 0 },
    maxTeamSize: { type: Number, default: 1, min: 1 },
    rules: { type: [String], default: [] },
    prizes: [String],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);
