import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlotBook | Book your salon appointment",
  description: "Pick a service, choose a time, and book in under a minute.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
