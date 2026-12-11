import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

export const OTP_LENGTH = 6;
export const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
export const OTP_MAX_ATTEMPTS = 5;
export const DEVICE_COOKIE_NAME = "portal_device";
export const DEVICE_TTL_DAYS = 30;

function otpSecret(): string {
  // AUTH_SECRET is already required by Auth.js; reuse it for the
  // HMAC so no second secret has to be configured.
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not set.");
  return secret;
}

/** A 6-digit code, zero-padded so "042815" stays six characters. */
export function generateOtpCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function hashDeviceId(deviceId: string): string {
  return createHash("sha256").update(deviceId).digest("hex");
}

type DevicePayload = { phone: string; deviceId: string; exp: number };

function signDevicePayload(payload: DevicePayload): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = createHmac("sha256", otpSecret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

function verifyDevicePayload(
  value: string
): { ok: true; payload: DevicePayload } | { ok: false } {
  const [body, sig] = value.split(".");
  if (!body || !sig) return { ok: false };
  const expected = createHmac("sha256", otpSecret())
    .update(body)
    .digest("base64url");
  // Constant-time compare so a forged signature cannot be probed.
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false };
  }
  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString("utf-8")
    ) as DevicePayload;
    if (typeof payload.phone !== "string" || typeof payload.deviceId !== "string") {
      return { ok: false };
    }
    if (typeof payload.exp !== "number" || payload.exp < Date.now()) {
      return { ok: false };
    }
    return { ok: true, payload };
  } catch {
    return { ok: false };
  }
}

/**
 * Trusts this device for one phone number for 30 days: stores a hash
 * of a random device id in the database and sets a signed httpOnly
 * cookie carrying the same id. The cookie alone is never enough —
 * the device row must also exist (so a device can be revoked).
 */
export async function trustDevice(phone: string): Promise<void> {
  const deviceId = randomBytes(32).toString("hex");
  const expiresAt = new Date(
    Date.now() + DEVICE_TTL_DAYS * 24 * 60 * 60 * 1000
  );
  await db.portalDevice.upsert({
    where: {
      phone_deviceHash: { phone, deviceHash: hashDeviceId(deviceId) },
    },
    update: { expiresAt, lastUsedAt: new Date() },
    create: { phone, deviceHash: hashDeviceId(deviceId), expiresAt },
  });
  const cookieStore = await cookies();
  cookieStore.set(DEVICE_COOKIE_NAME, signDevicePayload({
    phone,
    deviceId,
    exp: expiresAt.getTime(),
  }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DEVICE_TTL_DAYS * 24 * 60 * 60,
  });
}

/**
 * True when this browser carries a valid trusted-device cookie for
 * the given phone number. Checks the signature, the expiry, and that
 * the device row still exists in the database.
 */
export async function isTrustedDevice(phone: string): Promise<boolean> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(DEVICE_COOKIE_NAME)?.value;
  if (!raw) return false;
  const verified = verifyDevicePayload(raw);
  if (!verified.ok) return false;
  if (verified.payload.phone !== phone) return false;
  const device = await db.portalDevice.findUnique({
    where: {
      phone_deviceHash: {
        phone,
        deviceHash: hashDeviceId(verified.payload.deviceId),
      },
    },
  });
  if (!device || device.expiresAt.getTime() < Date.now()) return false;
  // Touch last-used so stale devices can be cleaned up later.
  await db.portalDevice.update({
    where: { id: device.id },
    data: { lastUsedAt: new Date() },
  });
  return true;
}
