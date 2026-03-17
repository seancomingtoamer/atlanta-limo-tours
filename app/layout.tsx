import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Atlanta LIMO TOURS | Luxury Limo Experiences in Atlanta",
  description:
    "Luxury limo services for weddings, birthdays, proms, nights out, and group experiences in Atlanta. Arrive in style. Ride in comfort. Book your experience today.",
  keywords: [
    "limo Atlanta",
    "luxury limo rental Atlanta",
    "party limo Atlanta",
    "wedding limo Atlanta",
    "prom limo Atlanta",
    "limo bowling Atlanta",
    "Atlanta limo tours",
  ],
  openGraph: {
    title: "Atlanta LIMO TOURS",
    description: "Luxury Limo Experiences in Atlanta — Arrive in Style",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
