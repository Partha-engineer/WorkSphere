import { describe, expect, it } from "vitest";
import {
  createSessionToken,
  readSessionRole,
  SessionConfigurationError,
} from "./session-token";

const secret = "test-secret-that-is-long-enough-123456";
const now = 1_800_000_000_000;

describe("signed role sessions", () => {
  it("creates and reads a valid role session", () => {
    const token = createSessionToken("project_manager", secret, now);
    expect(readSessionRole(token, secret, now)).toBe("project_manager");
  });

  it("rejects a modified token", () => {
    const token = createSessionToken("member", secret, now);
    expect(readSessionRole(`${token}x`, secret, now)).toBeNull();
  });

  it("rejects an expired token", () => {
    const token = createSessionToken("member", secret, now);
    expect(readSessionRole(token, secret, now + 8 * 60 * 60 * 1000)).toBeNull();
  });

  it("rejects missing secrets instead of issuing a session", () => {
    expect(() => createSessionToken("member", "short", now)).toThrow(
      SessionConfigurationError,
    );
  });

  it("handles absent or malformed cookies safely", () => {
    expect(readSessionRole(undefined, secret, now)).toBeNull();
    expect(readSessionRole("not-a-token", secret, now)).toBeNull();
  });
});
