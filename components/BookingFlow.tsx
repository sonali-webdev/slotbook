"use client";

import { useState } from "react";
import ServiceList, { type Service } from "./ServiceList";
import SlotPicker from "./SlotPicker";
import BookingForm from "./BookingForm";

export default function BookingFlow({ dates }: { dates: string[] }) {
  const [service, setService] = useState<Service | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);

  // Server said the slot is gone: clear the choice and reload fresh availability
  function handleSlotTaken() {
    setTime(null);
    setRefreshKey((k) => k + 1);
    setNotice("Sorry, that time was just booked by someone else. Please pick another time.");
  }

  return (
    <div className="space-y-8">
      <ServiceList selectedId={service?.id ?? null} onSelect={setService} />

      {service && (
        <div className="space-y-3">
          {notice && (
            <p role="alert" className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-amber-900">
              {notice}
            </p>
          )}
          <SlotPicker
            dates={dates}
            date={date}
            time={time}
            refreshKey={refreshKey}
            onDate={(d) => {
              setDate(d);
              setTime(null);
              setNotice(null);
            }}
            onTime={(t) => {
              setTime(t);
              setNotice(null);
            }}
          />
        </div>
      )}

      {service && date && time && (
        <BookingForm service={service} date={date} time={time} onSlotTaken={handleSlotTaken} />
      )}
    </div>
  );
}
