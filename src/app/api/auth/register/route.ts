import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { clientIp, isRateLimited } from "@/lib/rate-limit";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  shopName: z.string().trim().min(2, "Please enter your shop name."),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address.")),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export async function POST(request: Request) {
  // 10 registrations per IP per 15 minutes.
  if (isRateLimited(`register:${clientIp(request)}`)) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again in 15 minutes." },
      { status: 429, headers: { "Retry-After": "900" } }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 400 }
    );
  }

  const { name, shopName, email, password } = parsed.data;

  const existingUser = await db.user.findUnique({ where: { email } });
  if (existingUser) {
    return NextResponse.json(
      { error: "An account with this email already exists. Try logging in." },
      { status: 409 }
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  // The findUnique check above can race with a parallel register for the
  // same email — the unique constraint is the backstop, so catch it and
  // answer 409 instead of an unhandled 500.
  try {
    await db.user.create({
      data: {
        name,
        email,
        passwordHash,
        shop: {
          create: { name: shopName },
        },
      },
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      (error as { code?: string }).code === "P2002"
    ) {
      return NextResponse.json(
        { error: "এই email দিয়ে account আছে। লগইন করুন।" },
        { status: 409 }
      );
    }
    throw error;
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
