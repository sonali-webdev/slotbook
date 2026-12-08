import { z } from "zod";
import { generateSlots } from "./time";

export const bookingSchema = z.object({
  serviceId: z.string().min(1, "Choose a service"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date"),
  startTime: z.string().refine((t) => generateSlots().includes(t), "Invalid time slot"),
  customerName: z.string().trim().min(2, "Enter your name").max(80, "Name is too long"),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,15}$/, "Enter a valid phone number"),
  // Empty string from the form means "no email"
  email: z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.string().trim().email("Enter a valid email").max(120).optional()
  ),
});

export type BookingInput = z.infer<typeof bookingSchema>;
