import mongoose from "mongoose";

const cateringPackageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    serves: {
      type: String,
      required: true,
    },
    items: [
      {
        type: String,
      },
    ],
    startingPrice: {
      type: Number,
      required: true,
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

const CateringPackage = mongoose.model(
  "CateringPackage",
  cateringPackageSchema,
);

export default CateringPackage;