import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <h1 className="text-2xl font-semibold">Booking not found</h1>
      <p className="mt-2 text-stone-600">Check the reference and try again.</p>
      <Link href="/" className="mt-6 inline-block text-teal-800 underline">
        Back to booking
      </Link>
    </main>
  );
}
