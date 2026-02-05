import type { RequestHandler } from "express";
import parseCsvFromBuffer from "../utils/parseCsvFromStream.ts";
import validationJob from "../utils/validationJobs.ts";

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

  const jobAddResult = validationJob.addJob(parsedCsv);

  if (jobAddResult.result === "success") {
    return res.status(200).json({
      uploadId: jobAddResult.uuid,
      message: "File uploaded successfully. Processing started.",
    });
  } else {
    return res.status(500).json({ message: "Could not " });
  }
};

export default uploadCsvHandler;
