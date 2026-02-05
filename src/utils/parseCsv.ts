import csvParser from "csv-parser";
import { Readable } from "node:stream";
import type { Either } from "./Either.ts";

const parseCsvFromBuffer = async (buffer: Buffer) => {
  return new Promise<Either<Array<{ email: string; name: string }>>>((res) => {
    const results: Array<{ email: string; name: string }> = [];

    Readable.from(buffer)
      .pipe(csvParser())
      .on("data", (d) => {
        results.push(d);
      })
      .on("end", () => {
        res({ result: "Success", value: results });
      })
      .on("error", (e) => {
        res({ result: "Failure", reason: e.message });
      });
  });
};

export default parseCsvFromBuffer;
