import request from "supertest";
import app from "./app.ts";
import test, { it } from "node:test";
import assert from "node:assert/strict";

test("GET heartbeat", () => {
  it("should respond with 200 status", async () => {
    const res = await request(app).get("/heartbeat");
    assert.strictEqual(res.status, 200);
  });

  it("should have the alive message", async () => {
    const res = await request(app)
      .get("/heartbeat")
      .expect("Content-Type", /json/);

    assert.strictEqual(res.body.message, "I am alive");
  });
});
