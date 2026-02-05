import { randomUUID } from "node:crypto";
import type { MaybeValid } from "./mockValidateEmail.ts";
import PQueue from "p-queue";
import validateEmail from "./mockValidateEmail.ts";
import type { Either } from "./Either.ts";

type JobItemDetail = { name: string; email: string };
type JobItemUnProcessed = JobItemDetail & { processed: false };
type JobItemProcessed = JobItemDetail & { processed: true } & MaybeValid;
type JobItem = JobItemUnProcessed | JobItemProcessed;

type JobId = string;
type JobDetails = {
  totalRecords: number;
  details: Record<number, JobItem>;
};

type JobStatus = JobDetails & {
  status: "NOT STARTED" | "IN PROGRESS" | "COMPLETE";
  processedRecords: number;
  failedRecords: number;
};

const jobMap = new Map<JobId, JobDetails>();
const processQueue = new PQueue({ concurrency: 5, timeout: 500 });

const validationJob = {
  addJob: (list: Array<{ name: string; email: string }>) => {
    const uuid = randomUUID();

    try {
      const jobDetails: JobDetails = {
        totalRecords: list.length,
        details: list.reduce<Record<number, JobItem>>((acc, item, index) => {
          const { name, email } = item;

          acc[index] = { name, email, processed: false };

          return acc;
        }, {}),
      };

      jobMap.set(uuid, jobDetails);

      list.forEach((item, index) => {
        processQueue.add(async () => {
          const result = await validateEmail(item.email);

          const job = jobMap.get(uuid);

          if (result.valid) {
            const validJobItem: JobItemProcessed = {
              processed: true,
              valid: true,
              email: item.email,
              name: item.name,
            };

            if (job) {
              job.details[index] = validJobItem;
            }
          } else {
            const invalidJobItem: JobItemProcessed = {
              processed: true,
              valid: false,
              email: item.email,
              name: item.name,
              invalidReason: result.invalidReason,
            };

            if (job) {
              job.details[index] = invalidJobItem;
            }
          }
        });
      });

      return { result: "success", uuid };
    } catch {
      return { result: "failure" };
    }
  },
  getJob: (uuid: string): Either<JobStatus> => {
    const job = jobMap.get(uuid);

    if (job) {
      const records = Object.values(job.details);
      const processedRecords = records.filter(
        (d) => d.processed && d.valid,
      ).length;

      const failedRecords = records.filter(
        (d) => d.processed && !d.valid,
      ).length;

      const status =
        processedRecords + failedRecords === 0
          ? "NOT STARTED"
          : processedRecords + failedRecords === job.totalRecords
            ? "COMPLETE"
            : "IN PROGRESS";

      const jobStatus: JobStatus = {
        details: records,
        failedRecords,
        processedRecords,
        status,
        totalRecords: job.totalRecords,
      };
      return { result: "Success", value: jobStatus };
    } else {
      return { result: "Failure", reason: "Job not found" };
    }
  },
};

export default validationJob;
