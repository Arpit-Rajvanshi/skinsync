/* models/Analysis.js */
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name:     String,
  brand:    String,
  category: String,
  price:    Number,
  rating:   Number,
  desc:     String,
}, { _id: false });

const analysisSchema = new mongoose.Schema(
  {
    userId:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    skinType: { type: String, enum: ["oily","dry","normal","combination","acne"], required: true },
    tone:     { type: String },
    confidence: { type: String },
    faceDetected: { type: Boolean },
    metrics: {
      brightness: String,
      saturation: String,
      texture:    String,
    },
    recommendations: {
      skincare: [productSchema],
      beauty:   [productSchema],
      routine: {
        morning: [String],
        night:   [String],
      },
      beautyTips: [String],
    },
    imageRef: { type: String },   // filename of the analysed image (optional)
  },
  { timestamps: true }
);

export default mongoose.model("Analysis", analysisSchema);
