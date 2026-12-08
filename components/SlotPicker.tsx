"use client";

import { useEffect, useState } from "react";
import { formatDateLabel } from "@/lib/time";

type Slot = { time: string; available: boolean };
type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; slots: Slot[] };

type Props = {
  dates: string[];
  date: string | null;
  time: string | null;
  refreshKey: number;
  onDate: (date: string) => void;
  onTime: (time: string) => void;
};

export default function SlotPicker({ dates, date, time, refreshKey, onDate, onTime }: Props) {
  const [state, setState] = useState<State>({ status: "idle" });
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (!date) return;
    let cancelled = false; // ignore stale responses when the date changes quickly
    setState({ status: "loading" });
    fetch(`/api/slots?date=${date}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(({ slots }) => !cancelled && setState({ status: "ready", slots }))
      .catch(() => !cancelled && setState({ status: "error" }));
    return () => {
      cancelled = true;
    };
  }, [date, refreshKey, retry]);

  const noneFree = state.status === "ready" && !state.slots.some((s) => s.available);

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">Pick a date and time</h2>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
        {dates.map((d, i) => (
          <button
            key={d}
            onClick={() => onDate(d)}
            aria-pressed={d === date}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 ${
              d === date ? "border-teal-800 bg-teal-800 text-white" : "border-stone-300 bg-white"
            }`}
          >
            {i === 0 ? "Today" : formatDateLabel(d)}
          </button>
        ))}
      </div>

      {!date && <p className="mt-3 text-stone-500">Choose a date to see available times.</p>}

      {state.status === "loading" && (
        <div className="mt-3 grid grid-cols-3 gap-2" aria-busy="true">
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i} className="h-11 animate-pulse rounded-lg bg-stone-200" />
          ))}
        </div>
      )}

      {state.status === "error" && (
        <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
          <p>We couldn't load the times.</p>
          <button onClick={() => setRetry((n) => n + 1)} className="mt-2 font-medium underline">
            Try again
          </button>
        </div>
      )}

      {date && state.status === "ready" && (
        <>
          {noneFree && (
            <p className="mt-3 rounded-lg border border-stone-200 bg-white p-4 text-stone-600">
              No times left on this day. Try another date.
            </p>
          )}
          {!noneFree && (
            <div className="mt-3 grid grid-cols-3 gap-2">
              {state.slots.map((s) => (
                <button
                  key={s.time}
                  disabled={!s.available}
                  onClick={() => onTime(s.time)}
                  aria-pressed={s.time === time}
                  className={`h-11 rounded-lg border text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 ${
                    s.time === time
                      ? "border-teal-800 bg-teal-800 text-white"
                      : s.available
                      ? "border-stone-300 bg-white hover:border-stone-500"
                      : "cursor-not-allowed border-stone-200 bg-stone-100 text-stone-400 line-through"
                  }`}
                >
                  {s.time}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
