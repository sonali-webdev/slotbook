export default function Loading() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8" aria-busy="true">
      <div className="mb-6 h-8 w-40 animate-pulse rounded bg-stone-200" />
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-lg bg-stone-200" />
        ))}
      </div>
    </main>
  );
}
