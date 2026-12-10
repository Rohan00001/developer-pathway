
import { jwtVerify, SignJWT } from "jose";

const COOKIE_NAME = "developer_pathway_session";
const SESSION_DURATION = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret() {
  const secret = process.env.DEVELOPER_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "DEVELOPER_SESSION_SECRET must contain at least 32 characters."
    );
  }

  return new TextEncoder().encode(secret);
}

export async function createPathwaySession() {
  const secret = getSessionSecret();

  return new SignJWT({ access: "developer-pathway" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION}s`)
    .sign(secret);
}

export async function verifyPathwaySession(token?: string) {
  if (!token) return false;

  try {
    const secret = getSessionSecret();

    const { payload } = await jwtVerify(token, secret);

    return payload.access === "developer-pathway";
  } catch {
    return false;
  }
}

export const pathwaySessionConfig = {
  name: COOKIE_NAME,
  maxAge: SESSION_DURATION,
};
