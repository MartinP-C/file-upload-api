import type { RequestHandler } from "express";
import parseCsvFromBuffer from "../utils/parseCsvFromStream.ts";

const uploadCsvHandler: RequestHandler = async (req, res) => {
  if (!req.headers["content-type"]?.startsWith("multipart/form")) {
    return res
      .status(400)
      .json({ error: 'Content-Type must be "multipart/form"' });
  }

  const csvFile = req.file;

  if (csvFile === undefined) {
    return res.status(400).json({ error: "Must include a file" });
  }

  const parsedCsv = await parseCsvFromBuffer(csvFile.buffer);
  console.log("parsedCsv", parsedCsv);

  res.status(200).json();
};

export default uploadCsvHandler;
