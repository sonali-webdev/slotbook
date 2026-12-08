import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateSlots, isBookableDate, isPastSlot } from "@/lib/time";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") ?? "";
  if (!isBookableDate(date)) {
    return NextResponse.json({ error: "INVALID_DATE" }, { status: 400 });
  }
  try {
    // Only non-cancelled bookings block a slot
    const active = await prisma.booking.findMany({
      where: { date, status: { not: "CANCELLED" } },
      select: { startTime: true },
    });
    const taken = new Set(active.map((b) => b.startTime));
    const slots = generateSlots()
      .filter((time) => !isPastSlot(date, time))
      .map((time) => ({ time, available: !taken.has(time) }));
    return NextResponse.json({ slots });
  } catch {
    return NextResponse.json({ error: "SERVER_ERROR" }, { status: 500 });
  }
}
