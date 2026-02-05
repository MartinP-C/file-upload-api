import express from "express";
import { errorHandler } from "./src/middlewares/errorHandler.ts";
import uploadRoutes from "./src/routes/uploadRoutes.ts";
import statusRoutes from "./src/routes/statusRoutes.ts";

const app = express();

app.use(express.json());

app.use("/heartbeat", (req, res) => {
  res.status(200);
  res.json({ message: "I am alive" });
});

app.use("/upload", uploadRoutes);
app.use("/status", statusRoutes)

app.use(errorHandler);

export default app;
