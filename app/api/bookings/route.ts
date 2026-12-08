import { NextRequest, NextResponse } from "next/server";
import { randomInt } from "crypto";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { bookingSchema, type BookingInput } from "@/lib/validation";
import { isBookableDate, isPastSlot } from "@/lib/time";

class BookingError extends Error {
  constructor(public code: "SERVICE_NOT_FOUND" | "SLOT_TAKEN") {
    super(code);
  }
}

// Unambiguous characters (no 0/O, 1/I). Collision odds are negligible at this scale.
function makeReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "SB-";
  for (let i = 0; i < 6; i++) ref += chars[randomInt(chars.length)];
  return ref;
}

function createBooking(data: BookingInput) {
  return prisma.$transaction(async (tx) => {
    const service = await tx.service.findUnique({ where: { id: data.serviceId } });
    if (!service) throw new BookingError("SERVICE_NOT_FOUND");

    // Friendly pre-check. The partial unique index is the real guarantee under concurrency.
    const clash = await tx.booking.findFirst({
      where: { date: data.date, startTime: data.startTime, status: { not: "CANCELLED" } },
    });
    if (clash) throw new BookingError("SLOT_TAKEN");

    return tx.booking.create({
      data: {
        reference: makeReference(),
        serviceId: service.id,
        date: data.date,
        startTime: data.startTime,
        customerName: data.customerName,
        phone: data.phone,
        email: data.email ?? null,
        // status defaults to PENDING; the client never sets it
      },
    });
  }, {
  maxWait: 10000,
  timeout: 15000
});
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "VALIDATION", fields: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const data = parsed.data;

  if (!isBookableDate(data.date) || isPastSlot(data.date, data.startTime)) {
    return NextResponse.json({ error: "INVALID_SLOT" }, { status: 400 });
  }

  try {
    const booking = await createBooking(data);
    return NextResponse.json({ reference: booking.reference }, { status: 201 });
  } catch (e) {
    if (e instanceof BookingError) {
      if (e.code === "SLOT_TAKEN") return NextResponse.json({ error: "SLOT_TAKEN" }, { status: 409 });
      return NextResponse.json({ error: "SERVICE_NOT_FOUND" }, { status: 400 });
    }
    // Lost a race: another request inserted the same slot between our check and insert
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return NextResponse.json({ error: "SLOT_TAKEN" }, { status: 409 });
    }
    console.error("Booking error:", e);
    return NextResponse.json({ error: "SERVER_ERROR" }, { status: 500 });
  }
}
