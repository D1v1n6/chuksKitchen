import mongoose from "mongoose";

const specialSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    title: { type: String },
    label: { type: String },
    originalPrice: { type: Number, required: true },
    discountedPrice: { type: Number, required: true },
    endsAt: { type: Date, required: true },
  },
  { timestamps: true },
);

const Special = mongoose.model("Special", specialSchema);

export default Special;
