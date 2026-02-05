import test, { it } from "node:test";
import request from "supertest";
import app from "../../app.ts";

test("Status endpoint", () => {
  const testApp = request(app);

  it("does not rate limit the status endpoint", async () => {
    const tenRequests = Array(10)
      .fill(null)
      .map(() => testApp.post("/status/123").send());
    await Promise.all(tenRequests);

    // 11th over limit
    await testApp.post("/status/123").send().expect(404);
  });
});
