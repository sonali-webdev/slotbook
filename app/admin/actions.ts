"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { BookingStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  checkCredentials,
  createSessionToken,
  requireAdmin,
} from "@/lib/auth";

const loginSchema = z.object({
  username: z.string().min(1).max(100),
  password: z.string().min(1).max(200),
});

export async function login(formData: FormData) {
  const parsed = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });
  if (!parsed.success || !checkCredentials(parsed.data.username, parsed.data.password)) {
    redirect("/admin/login?error=1");
  }
  const store = await cookies();
  store.set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
  redirect("/admin");
}

export async function logout() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/admin/login");
}

const statusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["CONFIRMED", "CANCELLED"]),
});

export async function updateBookingStatus(formData: FormData) {
  await requireAdmin(); // never trust that the page was protected

  const parsed = statusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });
  if (!parsed.success) return;
  const { id, status } = parsed.data;

  // CANCELLED is final: the freed slot may already be rebooked, so reviving it
  // could break the one-active-booking-per-slot rule.
  const allowedFrom: BookingStatus[] = status === "CONFIRMED" ? ["PENDING"] : ["PENDING", "CONFIRMED"];

  await prisma.booking.updateMany({
    where: { id, status: { in: allowedFrom } },
    data: { status },
  });
  revalidatePath("/admin");
}
