import { connection, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

/**
 * TEMPORARY diagnostic endpoint for the live-login investigation
 * (2026-12-16). Returns only booleans/counts/hostname — no secrets,
 * no credentials, no user data. Remove once login is fixed.
 */
function databaseHost(): string | null {
  try {
    return new URL(process.env.DATABASE_URL ?? "").hostname || null;
  } catch {
    return null;
  }
}

export async function GET() {
  await connection();
  const base = {
    authSecretSet: Boolean(process.env.AUTH_SECRET),
    authUrlSet: Boolean(process.env.AUTH_URL),
    databaseHost: databaseHost(),
  };

  try {
    const [userCount, demo, staff, admin] = await Promise.all([
      db.user.count(),
      db.user.findUnique({
        where: { email: "demo@amardokan.app" },
        select: { passwordHash: true },
      }),
      db.user.findUnique({
        where: { email: "staff@amardokan.app" },
        select: { id: true },
      }),
      db.user.findUnique({
        where: { email: "admin@amardokan.app" },
        select: { id: true },
      }),
    ]);

    const demoPasswordMatches = demo?.passwordHash
      ? await bcrypt.compare("demo1234", demo.passwordHash)
      : null;

    return NextResponse.json({
      dbOk: true,
      userCount,
      demoExists: Boolean(demo),
      demoHasPasswordHash: Boolean(demo?.passwordHash),
      demoPasswordMatches,
      staffExists: Boolean(staff),
      adminExists: Boolean(admin),
      ...base,
    });
  } catch (error) {
    const name = error instanceof Error ? error.name : "UnknownError";
    const raw = error instanceof Error ? error.message : String(error);
    // Strip anything that looks like a connection string or credentials.
    const message = raw
      .replace(/postgres(?:ql)?:\/\/\S+/gi, "[redacted-url]")
      .slice(0, 300);

    return NextResponse.json({
      dbOk: false,
      userCount: null,
      demoExists: null,
      demoHasPasswordHash: null,
      demoPasswordMatches: null,
      staffExists: null,
      adminExists: null,
      errorName: name,
      errorMessage: message,
      ...base,
    });
  }
}
