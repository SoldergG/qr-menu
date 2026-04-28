import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "QR Menu — Digital Restaurant Menu",
  description: "Scan the QR code to view our menu. No app needed.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
