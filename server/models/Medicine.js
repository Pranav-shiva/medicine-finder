const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    alternatives: [
      {
        type: String,
        trim: true,
      },
    ],
    sideEffects: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  { timestamps: true }
);

// Case-insensitive search index
medicineSchema.index({ name: "text" });

module.exports = mongoose.model("Medicine", medicineSchema);
