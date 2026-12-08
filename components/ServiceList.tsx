"use client";

import { useCallback, useEffect, useState } from "react";

export type Service = { id: string; name: string; durationMinutes: number; price: number };

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; services: Service[] };

export default function ServiceList({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (service: Service) => void;
}) {
  const [state, setState] = useState<State>({ status: "loading" });

  const load = useCallback(async () => {
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/services");
      if (!res.ok) throw new Error();
      const { services } = await res.json();
      setState({ status: "ready", services });
    } catch {
      setState({ status: "error" });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">Choose a service</h2>

      {state.status === "loading" && (
        <div className="space-y-2" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-lg bg-stone-200" />
          ))}
        </div>
      )}

      {state.status === "error" && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
          <p>We couldn't load the services.</p>
          <button onClick={load} className="mt-2 font-medium underline">
            Try again
          </button>
        </div>
      )}

      {state.status === "ready" && state.services.length === 0 && (
        <p className="rounded-lg border border-stone-200 bg-white p-4 text-stone-600">
          No services are available right now. Please call the salon to book.
        </p>
      )}

      {state.status === "ready" && state.services.length > 0 && (
        <ul className="space-y-2">
          {state.services.map((s) => {
            const selected = s.id === selectedId;
            return (
              <li key={s.id}>
                <button
                  onClick={() => onSelect(s)}
                  aria-pressed={selected}
                  className={`flex w-full items-center justify-between rounded-lg border p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 ${
                    selected ? "border-teal-800 bg-teal-50" : "border-stone-200 bg-white hover:border-stone-400"
                  }`}
                >
                  <span>
                    <span className="block font-medium">{s.name}</span>
                    <span className="text-sm text-stone-500">{s.durationMinutes} min</span>
                  </span>
                  <span className="font-medium">₹{s.price}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
