import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDateLabel } from "@/lib/time";

export const dynamic = "force-dynamic";

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  const booking = await prisma.booking.findUnique({
    where: { reference },
    include: { service: true },
  });
  if (!booking) notFound();

  const rows: [string, string][] = [
    ["Service", booking.service.name],
    ["Date", formatDateLabel(booking.date)],
    ["Time", booking.startTime],
    ["Name", booking.customerName],
  ];

  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Booking received</h1>
      <p className="mt-1 text-stone-600">
        The salon will confirm your appointment. Keep your reference handy.
      </p>

      <div className="mt-6 rounded-lg border border-teal-800 bg-white p-5">
        <p className="text-sm text-stone-500">Reference</p>
        <p className="text-2xl font-semibold tracking-wide text-teal-800">{booking.reference}</p>
        <dl className="mt-4 divide-y divide-stone-200">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between py-2">
              <dt className="text-stone-500">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
          <div className="flex justify-between py-2">
            <dt className="text-stone-500">Status</dt>
            <dd className="font-medium">{booking.status === "PENDING" ? "Awaiting confirmation" : booking.status}</dd>
          </div>
        </dl>
      </div>

      <Link href="/" className="mt-6 inline-block text-teal-800 underline">
        Book another appointment
      </Link>
    </main>
  );
}
