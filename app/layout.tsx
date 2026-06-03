import type { Metadata } from "next";
import { Sora } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: "Nexa API Platform",
  description: "Design, monitor, and optimize Nexa-powered AI experiences.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-shell">
      <body className={`${sora.variable} font-sans bg-shell text-ink`}>
        {children}
      </body>
    </html>
  );
}
