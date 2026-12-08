// Salon local time is the single source of truth. Dates are "YYYY-MM-DD",
// times are "HH:mm". We never convert them through the server's timezone (UTC on Vercel).

export const OPEN_HOUR = 10;
export const CLOSE_HOUR = 19;
export const SLOT_MINUTES = 30;
export const WINDOW_DAYS = 14;

/** ["10:00", "10:30", ... "18:30"] */
export function generateSlots(): string[] {
  const slots: string[] = [];
  for (let m = OPEN_HOUR * 60; m + SLOT_MINUTES <= CLOSE_HOUR * 60; m += SLOT_MINUTES) {
    const hh = String(Math.floor(m / 60)).padStart(2, "0");
    const mm = String(m % 60).padStart(2, "0");
    slots.push(`${hh}:${mm}`);
  }
  return slots;
}

/** Current date and time in the salon's timezone. */
export function salonNow(): { date: string; time: string } {
  const timeZone = process.env.SALON_TIMEZONE ?? "Asia/Kolkata";
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  const hour = get("hour") === "24" ? "00" : get("hour"); // some engines return 24 at midnight
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${hour}:${get("minute")}` };
}

export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** Today through today + 14 days, inclusive. */
export function bookableDates(): string[] {
  const today = salonNow().date;
  return Array.from({ length: WINDOW_DAYS + 1 }, (_, i) => addDays(today, i));
}

export function isBookableDate(date: string): boolean {
  return bookableDates().includes(date);
}

/** A slot today is past once its start time has been reached. */
export function isPastSlot(date: string, time: string): boolean {
  const now = salonNow();
  return date === now.date && time <= now.time;
}

export function formatDateLabel(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}
