"use client";

export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
        <p>We couldn't load the admin page.</p>
        <button onClick={reset} className="mt-2 font-medium underline">
          Try again
        </button>
      </div>
    </main>
  );
}
