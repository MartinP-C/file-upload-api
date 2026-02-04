import request from "supertest";
import app from "../../app.ts";
import test, { it } from "node:test";
import assert from "node:assert/strict";

test("POST to upload", () => {
  const testApp = request(app);
  it("should accept CSV content type", async () => {
    const res = await testApp
      .post("/upload")
      .set("Content-Type", "text/csv")
      .attach("CSV", "TEST");

    assert.strictEqual(res.status, 200);
  });

  it("should not accept other file formats", async () => {
    const res = await testApp
      .post("/upload")
      .set("Content-Type", "application/json")
      .send();

    assert.strictEqual(res.status, 400);
  });

  it("should reject empty file with reason", async () => {
    const res = await testApp
      .post("/upload")
      .set("Content-Type", "text/csv")
      .send();

    assert.strictEqual(res.status, 400);
    assert.ok(res.body.error);
  });

  it("should handle a single CSV file", async () => {
    const res = await testApp
      .post("/upload")
      .set("Content-Type", "text/csv")
      .attach(
        "example.csv",
        `name,email
John Doe,john@example.com
Jane Smith,invalid-email
`,
      );

    assert.strictEqual(res.status, 200);
  });
});
