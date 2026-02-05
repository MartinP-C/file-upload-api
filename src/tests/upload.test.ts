import assert from "node:assert/strict";
import test, { it } from "node:test";
import request from "supertest";
import app from "../../app.ts";
import path from "node:path";

test("POST to upload", () => {
  const testApp = request(app);

  it("should not accept other file formats", async () => {
    const res = await testApp
      .post("/upload")
      .set("Content-Type", "application/json")
      .send();

    assert.strictEqual(res.status, 400);
  });

  it("should handle a single CSV file", async () => {
    const csvPath = path.join(import.meta.dirname, "./fixtures/example.csv");

    const res = await testApp.post("/upload").attach("file", csvPath, {
      filename: "example.csv",
      contentType: "text/csv",
    });

    assert.strictEqual(res.status, 200);
  });

  it("should return a job ID that can be queried", async () => {
    const csvPath = path.join(import.meta.dirname, "./fixtures/example.csv");

    const res = await testApp.post("/upload").attach("file", csvPath, {
      filename: "example.csv",
      contentType: "text/csv",
    });

    assert.strictEqual(res.status, 200);

    setTimeout(async () => {
      const jobId = res.body.uploadId;

      const statusResponse = await testApp.get(`/status/${jobId}`);

      assert.strictEqual(statusResponse.status, 200);
      assert.strictEqual(statusResponse.body.uploadId, jobId);
      assert.strictEqual(statusResponse.body.totalRecords, 3);
      assert.strictEqual(statusResponse.body.failedRecords, 2);
    }, 5000);
  });

  it("rate limits the upload endpoint", async () => {
    const tenRequests = Array(10)
      .fill(null)
      .map(() => testApp.post("/upload").send());
    await Promise.all(tenRequests);

    // 11th over limit
    await testApp.post("/upload").send().expect(429);
  });

  it("does not rate limit the status endpoint", async () => {
    const tenRequests = Array(10)
      .fill(null)
      .map(() => testApp.post("/status/123").send());
    await Promise.all(tenRequests);

    // 11th over limit
    await testApp.post("/status/123").send().expect(404);

  })
});
