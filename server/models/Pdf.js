import mongoose from "mongoose";

const pdfSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  fileUrl: { type: String, required: true },
  publicId: { type: String, required: true },
  fileSize: { type: Number, default: 0 },
  uploadedBy: { type: String, default: "Unknown" }
}, { timestamps: true });

export default mongoose.model("Pdf", pdfSchema);
