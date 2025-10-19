import express from "express";
import cors from "cors";
import noteRoutes from "./features/notes/note.routes";

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/notes", noteRoutes);

app.get("/", (_req, res) => {
  res.send("Notes API is running...");
});

export default app;
