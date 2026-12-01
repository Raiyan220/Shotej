import type { Metadata } from "next";
import { Fraunces, Inter, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const bengali = Noto_Sans_Bengali({ subsets: ["bengali"], variable: "--font-bengali" });

export const metadata: Metadata = {
  title: "NajjoDam (ন্যায্যদাম) — Fresh-produce grading & buyer matching for Bangladesh",
  description:
    "Hub agents photograph a crate with an ordinary phone. NajjoDam grades the produce, estimates how long it will stay fresh, and finds the buyer who pays the most after transport. Round 1 prototype for Aethermind 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${bengali.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
