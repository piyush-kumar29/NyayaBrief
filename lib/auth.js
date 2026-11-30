import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE_NAME = "nyayabrief_session";

function getJwtSecret() {
  const secret =
    process.env.JWT_SECRET ||
    "nyayabrief-district-judiciary-jwt-secret-2026-dev";
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(user) {
  return new SignJWT({
    sub: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    courtBench: user.courtBench,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecret());
}

export async function verifySessionToken(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (
      typeof payload.sub !== "string" ||
      typeof payload.name !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.role !== "string"
    ) {
      return null;
    }
    return {
      id: payload.sub,
      name: payload.name,
      email: payload.email,
      role: payload.role,
      courtBench:
        typeof payload.courtBench === "string"
          ? payload.courtBench
          : "District Court Bench",
    };
  } catch {
    return null;
  }
}
