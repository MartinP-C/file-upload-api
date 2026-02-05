import type { RequestHandler } from "express";
import { AppError } from "../middlewares/errorHandler.ts";
import parseCsvFromBuffer from "../utils/parseCsvFromStream.ts";
import validationJob from "../utils/validationJobs.ts";

const uploadCsvHandler: RequestHandler = async (req, res) => {
  if (!req.headers["content-type"]?.startsWith("multipart/form")) {
    throw new AppError({
      status: 400,
      message: 'Content-Type must be "multipart/form"',
    });
  }

  const csvFile = req.file;

  if (csvFile === undefined) {
    throw new AppError({
      status: 400,
      message: "Must include a file",
    });
  }

  const parsedCsvResult = await parseCsvFromBuffer(csvFile.buffer);

  if (parsedCsvResult.result === "Failure") {
    throw new AppError({ status: 500, message: parsedCsvResult.reason });
  }

  const jobAddResult = validationJob.addJob(parsedCsvResult.value);

  if (jobAddResult.result === "success") {
    return res.status(200).json({
      uploadId: jobAddResult.uuid,
      message: "File uploaded successfully. Processing started.",
    });
  } else {
    throw new AppError({ status: 500, message: "Could not create job" });
  }
};

export default uploadCsvHandler;
