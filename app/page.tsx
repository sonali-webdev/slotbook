import BookingFlow from "@/components/BookingFlow";
import { bookableDates } from "@/lib/time";

export const dynamic = "force-dynamic"; // "today" must be computed per request

export default function Home() {
  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">SlotBook</h1>
      <p className="mt-1 mb-8 text-stone-600">Book your salon appointment in under a minute.</p>
      <BookingFlow dates={bookableDates()} />
    </main>
  );
}
