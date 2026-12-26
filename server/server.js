import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import pdfRoutes from "./routes/pdf.routes.js";


const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://downdocs.onrender.com"
];

app.use(cors({
  origin: allowedOrigins
}));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "PDF Library API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/pdfs", pdfRoutes);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  });
