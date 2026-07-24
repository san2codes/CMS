const mongoose = require("mongoose");

const BlockSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ["heading", "paragraph", "list", "quote", "image"],
    },

    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  { _id: false },
);

const PageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    blocks: [BlockSchema],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Page", PageSchema);
