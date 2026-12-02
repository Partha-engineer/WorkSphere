import { createHmac, timingSafeEqual } from "node:crypto";
import { isRole, type Role } from "./roles";

export const SESSION_COOKIE = "worksphare-session";
const SESSION_LIFETIME_SECONDS = 60 * 60 * 8;

type SessionPayload = {
  role: Role;
  expiresAt: number;
};

export class SessionConfigurationError extends Error {
  constructor() {
    super("SESSION_SECRET must contain at least 32 characters.");
    this.name = "SessionConfigurationError";
  }
}

function getSecret(secret: string | undefined): string {
  if (!secret || secret.length < 32) {
    throw new SessionConfigurationError();
  }
  return secret;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createSessionToken(
  role: Role,
  secret = process.env.SESSION_SECRET,
  now = Date.now(),
): string {
  const safeSecret = getSecret(secret);
  const payload: SessionPayload = {
    role,
    expiresAt: Math.floor(now / 1000) + SESSION_LIFETIME_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString(
    "base64url",
  );
  return `${encodedPayload}.${sign(encodedPayload, safeSecret)}`;
}

export function readSessionRole(
  token: string | undefined,
  secret = process.env.SESSION_SECRET,
  now = Date.now(),
): Role | null {
  if (!token) return null;
  const safeSecret = getSecret(secret);
  const [encodedPayload, providedSignature, extraPart] = token.split(".");
  if (!encodedPayload || !providedSignature || extraPart !== undefined) {
    return null;
  }

  const expectedSignature = sign(encodedPayload, safeSecret);
  const expected = Buffer.from(expectedSignature);
  const provided = Buffer.from(providedSignature);
  if (
    expected.length !== provided.length ||
    !timingSafeEqual(expected, provided)
  ) {
    return null;
  }

  let payload: unknown;
  try {
    payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    );
  } catch {
    return null;
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("role" in payload) ||
    !("expiresAt" in payload) ||
    typeof payload.role !== "string" ||
    !isRole(payload.role) ||
    typeof payload.expiresAt !== "number" ||
    payload.expiresAt <= Math.floor(now / 1000)
  ) {
    return null;
  }

  return payload.role;
}
