import csvParser from "csv-parser";
import { Readable } from "node:stream";

const parseCsvFromBuffer = (buffer: Buffer) => {
  return new Promise<Array<Record<string, string>>>((res, rej) => {
    const results: Array<Record<string, string>> = [];

    Readable.from(buffer)
      .pipe(csvParser())
      .on("data", (d) => {
        results.push(d);
      })
      .on("end", () => {
        res(results);
      })
      .on("error", rej);
  });
};

export default parseCsvFromBuffer;
