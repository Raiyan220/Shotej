import type { Metadata } from "next";
import { Fraunces, Inter, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const bengali = Noto_Sans_Bengali({ subsets: ["bengali"], variable: "--font-bengali" });

const DESCRIPTION =
  "Hub agents photograph a crate with an ordinary phone. Shotej grades the produce, estimates how long it will stay fresh, and finds the buyer who pays the most after transport. Aethermind 2026, Track 01 Agritech, UN SDG Target 12.3. Round 1 interactive prototype with simulated data.";

export const metadata: Metadata = {
  title: "Shotej (সতেজ) — Fresh-produce grading & buyer matching for Bangladesh",
  description: DESCRIPTION,
  keywords: [
    "Shotej",
    "সতেজ",
    "post-harvest loss",
    "Bangladesh agritech",
    "shelf-life prediction",
    "produce grading",
    "SDG 12.3",
    "Aethermind 2026",
  ],
  openGraph: {
    title: "Shotej (সতেজ) — Every crate has a clock",
    description: DESCRIPTION,
    type: "website",
    locale: "en_US",
  },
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
