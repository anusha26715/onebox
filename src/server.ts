// src/server.ts
import express from "express";
import dotenv from "dotenv";
import { router } from "./routes";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api", router);

app.get("/health", (_, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
