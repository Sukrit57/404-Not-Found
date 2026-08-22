import type { Metadata, Viewport } from "next";

import { cn } from "@/lib/utils";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "NEXA — Future-Proof Your Money",
    template: "%s · NEXA",
  },
  description:
    "NEXA is a money-intelligence platform: track resilience, simulate futures, and make every financial decision with confidence.",
};

export const viewport: Viewport = {
  themeColor: "#04060F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn("dark")}>
      <body>{children}</body>
    </html>
  );
}