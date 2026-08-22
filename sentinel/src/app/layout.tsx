import React from "react";
import { Providers } from "./providers";
import "./globals.css";

export const metadata = {
  title: "NEXA Sentinel - Financial Security & Threat Detection",
  description: "Your intelligent financial safety layer. Detect scams, analyze threats, and protect your finances.",
};

export const viewport = {
  themeColor: "#0F172A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
        <Providers>
          <div className="min-h-screen flex flex-col">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
