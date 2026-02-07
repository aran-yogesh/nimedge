import { describe, it, expect } from "vitest";
import { healthCheck } from "./healthCheck";

describe("healthCheck", () => {
  it('returns status "ok"', () => {
    const result = healthCheck();
    expect(result.status).toBe("ok");
  });

  it("returns a valid ISO 8601 timestamp", () => {
    const before = new Date().toISOString();
    const result = healthCheck();
    const after = new Date().toISOString();

    expect(result.timestamp).toBeDefined();
    expect(result.timestamp >= before).toBe(true);
    expect(result.timestamp <= after).toBe(true);
    expect(new Date(result.timestamp).toISOString()).toBe(result.timestamp);
  });

  it("returns an object with exactly two keys", () => {
    const result = healthCheck();
    expect(Object.keys(result)).toHaveLength(2);
    expect(Object.keys(result).sort()).toEqual(["status", "timestamp"]);
  });
});
