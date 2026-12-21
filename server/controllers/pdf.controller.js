import cloudinary from "../config/cloudinary.js";
import Pdf from "../models/Pdf.js";

export async function getPdfs(req, res) {
  try {
    const pdfs = await Pdf.find().sort({ createdAt: -1 }).select("-publicId");
    res.json({ success: true, pdfs });
  } catch {
    res.status(500).json({ success: false, message: "Could not load PDFs" });
  }
}

export async function uploadPdf(req, res) {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "Please select a PDF" });

    const uploaded = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: "raw", folder: "pdf-library", format: "pdf" },
        (error, result) => error ? reject(error) : resolve(result)
      );
      stream.end(req.file.buffer);
    });

    const pdf = await Pdf.create({
      title: req.body.title?.trim() || req.file.originalname,
      fileUrl: uploaded.secure_url,
      publicId: uploaded.public_id,
      fileSize: req.file.size,
      uploadedBy: req.body.uploadedBy || "Library user"
    });

    res.status(201).json({ success: true, pdf });
  } catch (error) {
    console.error("PDF upload error:", error.message);
    res.status(500).json({ success: false, message: "PDF upload failed" });
  }
}
