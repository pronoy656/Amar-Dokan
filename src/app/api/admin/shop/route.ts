import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { db } from "@/lib/db";

const updateShopSchema = z.object({
  name: z.string().trim().min(2, "Shop name must be at least 2 characters."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  address: z.string().trim().max(200).optional().or(z.literal("")),
});

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateShopSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid shop details." },
      { status: 400 }
    );
  }

  const existingShop = await db.shop.findUnique({
    where: { ownerId: session.user.id },
    select: { id: true },
  });

  if (!existingShop) {
    return NextResponse.json({ error: "Shop not found." }, { status: 404 });
  }

  const updated = await db.shop.update({
    where: { id: existingShop.id },
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone || null,
      address: parsed.data.address || null,
    },
    select: { id: true, name: true, phone: true, address: true },
  });

  return NextResponse.json({ shop: updated });
}
