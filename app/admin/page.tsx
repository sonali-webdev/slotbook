import type { Metadata } from "next";
import Link from "next/link";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { formatDateLabel } from "@/lib/time";
import CancelButton from "@/components/CancelButton";
import { logout, updateBookingStatus } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Bookings | SlotBook admin", robots: { index: false } };

const BADGE: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-900",
  CONFIRMED: "bg-teal-100 text-teal-900",
  CANCELLED: "bg-stone-200 text-stone-600",
};

// S9: the filter comes from the URL (?date=YYYY-MM-DD). Anything invalid is ignored.
const dateParam = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  await requireAdmin();

  const { date: rawDate } = await searchParams;
  const parsed = dateParam.safeParse(rawDate);
  const date = parsed.success ? parsed.data : undefined;

  const bookings = await prisma.booking.findMany({
    where: date ? { date } : undefined,
    include: { service: true },
    orderBy: [{ date: "asc" }, { startTime: "asc" }],
  });

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Bookings</h1>
          <p className="text-stone-600">
            {bookings.length} {date ? `on ${date}` : "total"}
          </p>
        </div>
        <form action={logout}>
          <button className="text-teal-800 underline">Log out</button>
        </form>
      </div>

      <form method="get" className="mb-6 flex items-end gap-2">
        <div className="flex-1">
          <label htmlFor="date" className="text-sm font-medium">Filter by date</label>
          <input
            id="date"
            name="date"
            type="date"
            defaultValue={date ?? ""}
            className="mt-1 h-11 w-full rounded-lg border border-stone-300 bg-white px-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800"
          />
        </div>
        <button
          type="submit"
          className="h-11 rounded-lg bg-teal-800 px-4 text-sm font-medium text-white hover:bg-teal-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
        >
          Filter
        </button>
        {date && (
          <Link href="/admin" className="flex h-11 items-center text-teal-800 underline">
            Clear
          </Link>
        )}
      </form>

      {bookings.length === 0 ? (
        <p className="rounded-lg border border-stone-200 bg-white p-4 text-stone-600">
          {date
            ? `No bookings on ${date}. Pick another date or clear the filter.`
            : "No bookings yet. New bookings appear here as soon as customers make them."}
        </p>
      ) : (
        <ul className="space-y-3">
          {bookings.map((b) => (
            <li key={b.id} className="rounded-lg border border-stone-200 bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">
                    {formatDateLabel(b.date)}, {b.startTime}
                  </p>
                  <p className="text-sm text-stone-600">{b.service.name}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${BADGE[b.status]}`}>
                  {b.status.charAt(0) + b.status.slice(1).toLowerCase()}
                </span>
              </div>

              <p className="mt-3">{b.customerName}</p>
              <p className="text-sm">
                <a href={`tel:${b.phone}`} className="text-teal-800 underline">{b.phone}</a>
                {b.email && <span className="text-stone-600"> · {b.email}</span>}
              </p>
              <p className="mt-1 text-xs text-stone-500">Ref {b.reference}</p>

              {b.status !== "CANCELLED" && (
                <div className="mt-3 flex gap-2">
                  {b.status === "PENDING" && (
                    <form action={updateBookingStatus}>
                      <input type="hidden" name="id" value={b.id} />
                      <input type="hidden" name="status" value="CONFIRMED" />
                      <button
                        type="submit"
                        className="h-10 rounded-lg bg-teal-800 px-4 text-sm font-medium text-white hover:bg-teal-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
                      >
                        Confirm
                      </button>
                    </form>
                  )}
                  <form action={updateBookingStatus}>
                    <input type="hidden" name="id" value={b.id} />
                    <input type="hidden" name="status" value="CANCELLED" />
                    <CancelButton />
                  </form>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}