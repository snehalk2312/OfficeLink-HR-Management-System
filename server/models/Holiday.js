// server/models/Holiday.js
import mongoose from "mongoose";

const holidaySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      enum: ["public", "optional"],
      default: "public",
    },
  },
  { timestamps: true }
);

// same date par duplicate holiday avoid
holidaySchema.index({ date: 1 }, { unique: true });

const Holiday = mongoose.model("Holiday", holidaySchema);
export default Holiday;