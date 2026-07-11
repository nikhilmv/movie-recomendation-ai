import "dotenv/config";
import express from "express";
import cors from "cors";
import { recommendRouter } from "./routes/recommended.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    message: "Health Check",
    status: "OK",
  });
});

app.use("/api/recommend", recommendRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
