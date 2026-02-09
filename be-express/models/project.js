const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const projectSchema = new Schema(
  {
    name: { type: String, required: true },
    image: { type: String, required: true },
    description: { type: String },
    projectType: {
      type: String,
      enum: ["design", "construction"],
      required: true,
    },
    buildingType: {
      type: String,
      enum: ["villa", "apartment", "townhouse"],
      required: true,
    },
  },
  { versionKey: false },
);

module.exports =
  mongoose.models.project || mongoose.model("project", projectSchema);
