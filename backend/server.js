import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import connectdb from "./db.js";
import router from "./routes/book.route.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/books", router);

const PORT = process.env.PORT || 3000;
const __dirname = path.resolve();

// 👉 Serve frontend build in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "frontend", "dist")));

  // ⚠️ REGEX route – not "*" or "/*"
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
  });
}

app.listen(PORT, () => {
  connectdb();
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
