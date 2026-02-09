const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const interiorSchema = new Schema(
  {
    name: { type: String, required: true },
    image: { type: String, required: true },
    originalPrice: { type: Number, default: 0 },

    projectType: {
      type: String,
      enum: ["amount", "percent"],
      required: true,
    },

    discountValue: {
      type: Number,
      validate: {
        validator: function (value) {
          if (this.projectType === "percent") {
            return value <= 100;
          }
          return true;
        },
        message: "The discountValue (percent) must not exceed 100.",
      },
      default: 0,
    },

    is_contact: { type: Boolean, required: true },
  },
  { versionKey: false },
);

module.exports =
  mongoose.models.interior || mongoose.model("interior", interiorSchema);
