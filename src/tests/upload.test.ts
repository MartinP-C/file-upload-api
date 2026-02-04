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
      .send();

    assert.strictEqual(res.status, 200);
  });

  it("should not accept other file formats", async () => {
    const res = await testApp
      .post("/upload")
      .set("Content-Type", "application/json")
      .send();

    assert.strictEqual(res.status, 400);
  });
});
