import type { Metadata } from "next";
import { Hanken_Grotesk, Public_Sans } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  weight: ["600", "700", "800"],
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Apex Academy — IELTS, JEE/NEET, UPSC Coaching",
  description:
    "From band scores to AIRs — Apex Academy pairs rigorous IELTS, JEE-NEET and UPSC programs with mentors who've cleared them.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${hanken.variable} ${publicSans.variable}`}>
      <body className="font-body bg-white text-slate-700 antialiased">
        {children}
      </body>
    </html>
  );
}