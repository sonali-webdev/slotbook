import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { login } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin login | SlotBook", robots: { index: false } };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdmin()) redirect("/admin");
  const { error } = await searchParams;

  const field =
    "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800";

  return (
    <main className="mx-auto max-w-sm px-4 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Admin login</h1>
      <p className="mt-1 mb-6 text-stone-600">Sign in to manage bookings.</p>

      <form action={login} className="space-y-4">
        <div>
          <label htmlFor="username" className="text-sm font-medium">Username</label>
          <input id="username" name="username" autoComplete="username" required className={field} />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className={field} />
        </div>

        {error && (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-800">
            Wrong username or password.
          </p>
        )}

        <button
          type="submit"
          className="h-12 w-full rounded-lg bg-teal-800 font-medium text-white hover:bg-teal-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
