import type { Metadata } from "next";
import { Fraunces, Inter, Jost } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "GS Stone Crafts",
  description: "Premium marble handicrafts",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jost.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
