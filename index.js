import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { addRow } from "./sheets.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/register", async (req, res) => {
  try {
    await addRow(req.body);
    res.json({ success: true });
  } catch (err) {
    console.error("Sheet error:", err);
    res.status(500).json({ success: false });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
