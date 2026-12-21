import { Router } from "express";
import multer from "multer";
import { getPdfs, uploadPdf } from "../controllers/pdf.controller.js";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const isPdf = file.mimetype === "application/pdf" && file.originalname.toLowerCase().endsWith(".pdf");
    cb(isPdf ? null : new Error("Only PDF files are allowed"), isPdf);
  }
});

router.get("/", getPdfs);
router.post("/upload", upload.single("pdf"), uploadPdf);
export default router;
