import type { RequestHandler } from "express";
import validationJob from "../utils/validationJobs.ts";

const getUploadStatus: RequestHandler<{ uploadId?: string }> = async (
  req,
  res,
) => {
  const { uploadId } = req.params;

  if (!uploadId) {
    return res.status(400).send();
  }

  const jobStatusResult = validationJob.getJob(uploadId);

  if (jobStatusResult.result === "Success") {
    const responseBody = { ...jobStatusResult.value, uploadId };

    return res.status(200).json(responseBody);
  } else {
    return res.status(404).send();
  }
};

export default getUploadStatus;
