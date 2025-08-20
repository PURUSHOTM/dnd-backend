import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGODB_URI || "mongodb+srv://pkkashyap110:CILvOqL6Ic7cyNhD@cluster0.ahp1eo1.mongodb.net/";
if (!mongoUri) {
  console.error("MONGODB_URI env var is required");
  process.exit(1);
}

await mongoose.connect(mongoUri, {
  dbName: process.env.MONGODB_DBNAME || "dragdrop_demo",
});

const positionsSchema = new mongoose.Schema(
  {
    // A single document for the single board per demo app
    key: { type: String, required: true, unique: true },
    positions: {
      label1: { type: Number, default: 0 },
      label2: { type: Number, default: 4 },
      label3: { type: Number, default: 8 },
    },
  },
  { timestamps: true }
);

const PositionsModel = mongoose.model("Positions", positionsSchema);

async function getOrCreateDoc() {
  let doc = await PositionsModel.findOne({ key: "default" });
  if (!doc) {
    doc = await PositionsModel.create({ key: "default", positions: { label1: 0, label2: 4, label3: 8 } });
  }
  return doc;
}

app.get("/api/positions", async (_req, res) => {
  try {
    const doc = await getOrCreateDoc();
    res.json(doc.positions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load positions" });
  }
});

app.post("/api/positions", async (req, res) => {
  try {
    const { positions } = req.body;
    if (!positions) return res.status(400).json({ error: "positions is required" });
    const doc = await getOrCreateDoc();
    doc.positions = positions;
    await doc.save();
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save positions" });
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});



