
import { Router } from "express";
import multer from "multer";
import {
  getPdfs,
  uploadPdf,
  deletePdf
} from "../controllers/pdf.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const isPdf =
      file.mimetype === "application/pdf" &&
      file.originalname.toLowerCase().endsWith(".pdf");

    cb(isPdf ? null : new Error("Only PDF files are allowed"), isPdf);
  }
});

router.get("/", getPdfs);
router.post("/upload", authMiddleware, upload.single("pdf"), uploadPdf);

// Only logged-in users can delete PDFs
router.delete("/:id", authMiddleware, deletePdf);

export default router;
