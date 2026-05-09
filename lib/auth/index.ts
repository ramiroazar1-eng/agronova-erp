import "server-only";

import crypto from "crypto";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { erpUsers } from "@/lib/db/schema";

const SESSION_COOKIE = "agronova_erp_session";

export type AuthRole = "admin" | "internal";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: AuthRole;
};

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET is not defined");
  }

  return secret;
}

function base64UrlEncode(value: string) {
  return Buffer.from(value).toString("base64url");
}

function base64UrlDecode(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function signPayload(payload: string) {
  return crypto
    .createHmac("sha256", getAuthSecret())
    .update(payload)
    .digest("base64url");
}

function safeCompare(a: string, b: string) {
  const aBuffer = Buffer.from(a);
  const bBuffer = Buffer.from(b);

  if (aBuffer.length !== bBuffer.length) return false;

  return crypto.timingSafeEqual(aBuffer, bBuffer);
}

function verifyPassword(password: string, storedHash: string) {
  const [algorithm, salt, hash] = storedHash.split(":");

  if (algorithm !== "scrypt" || !salt || !hash) return false;

  const candidate = crypto.scryptSync(password, salt, 64).toString("hex");

  return safeCompare(candidate, hash);
}

function normalizeRole(role: string): AuthRole {
  return role === "admin" ? "admin" : "internal";
}

async function createSession(userId: string) {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * 7;

  const payload = base64UrlEncode(
    JSON.stringify({
      userId,
      exp: expiresAt,
    })
  );

  const signature = signPayload(payload);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, `${payload}.${signature}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(expiresAt),
  });
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE)?.value;

  if (!session) return null;

  const [payload, signature] = session.split(".");

  if (!payload || !signature) return null;

  const expectedSignature = signPayload(payload);

  if (!safeCompare(signature, expectedSignature)) return null;

  let parsed: { userId?: string; exp?: number };

  try {
    parsed = JSON.parse(base64UrlDecode(payload));
  } catch {
    return null;
  }

  if (!parsed.userId || !parsed.exp || parsed.exp < Date.now()) {
    return null;
  }

  const [user] = await db
    .select({
      id: erpUsers.id,
      email: erpUsers.email,
      name: erpUsers.name,
      role: erpUsers.role,
      active: erpUsers.active,
    })
    .from(erpUsers)
    .where(eq(erpUsers.id, parsed.userId))
    .limit(1);

  if (!user || !user.active) return null;

  return {
    id: user.id,
    email: user.email,
    name: user.name || user.email,
    role: normalizeRole(user.role),
  };
}

export async function requireUser(): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function loginAction(formData: FormData) {
  "use server";

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect("/login?error=missing");
  }

  const [user] = await db
    .select()
    .from(erpUsers)
    .where(eq(erpUsers.email, email))
    .limit(1);

  if (!user || !user.active || !verifyPassword(password, user.passwordHash)) {
    redirect("/login?error=invalid");
  }

  await createSession(user.id);

  redirect("/workspace");
}

export async function logout() {
  const cookieStore = await cookies();

  cookieStore.delete(SESSION_COOKIE);
}
