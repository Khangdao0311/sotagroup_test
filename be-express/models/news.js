const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const newsSchema = new Schema(
  {
    image: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
  },
  { versionKey: false },
);

module.exports = mongoose.models.news || mongoose.model("news", newsSchema);
