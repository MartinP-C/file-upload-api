import type { RequestHandler } from "express";

const uploadCsvHandler: RequestHandler = (req, res) => {
  if (req.headers["content-type"] !== "text/csv") {
    return res.status(400).send({ error: 'Content-Type must be "text/csv"' });
  }

  res.status(200).send();
};

export default uploadCsvHandler;
