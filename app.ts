import express from "express";
import uploadRoutes from "./src/routes/uploadRoutes.ts";

const app = express();

app.use("/heartbeat", (req, res) => {
  res.status(200);
  res.json({ message: "I am alive" });
});

app.use("/upload", uploadRoutes);

export default app;
