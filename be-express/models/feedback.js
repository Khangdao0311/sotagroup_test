const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const feedbackSchema = new Schema(
  {
    image: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String },
  },
  { versionKey: false },
);

module.exports =
  mongoose.models.feedback || mongoose.model("feedback", feedbackSchema);
