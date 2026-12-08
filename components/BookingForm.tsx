"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { formatDateLabel } from "@/lib/time";
import type { Service } from "./ServiceList";

type FieldErrors = Record<string, string[] | undefined>;

type Props = {
  service: Service;
  date: string;
  time: string;
  onSlotTaken: () => void;
};

export default function BookingForm({ service, date, time, onSlotTaken }: Props) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fields, setFields] = useState<FieldErrors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFields({});
    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service.id,
          date,
          startTime: time,
          customerName: form.get("customerName"),
          phone: form.get("phone"),
          email: form.get("email"),
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 201) {
        router.push(`/confirmation/${data.reference}`); // stay disabled until navigation
        return;
      }
      if (res.status === 409 || data.error === "INVALID_SLOT") {
        onSlotTaken();
        return;
      }
      if (res.status === 400 && data.error === "VALIDATION") {
        setFields(data.fields ?? {});
        setError("Please fix the highlighted fields.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Network problem. Check your connection and try again.");
    }
    setSubmitting(false);
  }

  const input = (name: string) =>
    `mt-1 w-full rounded-lg border bg-white px-3 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 ${
      fields[name] ? "border-red-500" : "border-stone-300"
    }`;

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">Your details</h2>
      <p className="mb-4 rounded-lg bg-teal-50 p-3 text-sm text-teal-900">
        {service.name} · {formatDateLabel(date)} at {time}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="customerName" className="text-sm font-medium">Name</label>
          <input id="customerName" name="customerName" autoComplete="name" required className={input("customerName")} />
          {fields.customerName && <p className="mt-1 text-sm text-red-700">{fields.customerName[0]}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium">Phone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required className={input("phone")} />
          {fields.phone && <p className="mt-1 text-sm text-red-700">{fields.phone[0]}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email <span className="font-normal text-stone-500">(optional)</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={input("email")} />
          {fields.email && <p className="mt-1 text-sm text-red-700">{fields.email[0]}</p>}
        </div>

        {error && (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-800">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="h-12 w-full rounded-lg bg-teal-800 font-medium text-white hover:bg-teal-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2 disabled:opacity-60"
        >
          {submitting ? "Booking…" : "Book appointment"}
        </button>
      </form>
    </section>
  );
}
