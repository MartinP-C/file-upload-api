import express from "express";

const app = express();

app.use("/heartbeat", (req, res) => {
  res.status(200);
  res.json({ message: "I am alive" });
});

export default app;
