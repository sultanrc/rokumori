import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  weight: "800",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rokumori — Y2K Streetwear",
  description:
    "Serving nostalgic Y2K heat. Limited drops, maximum attitude.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSans.variable} ${barlow.variable} scroll-smooth`}
    >
      <body className="bg-white font-sans text-[#090909]">{children}</body>
    </html>
  );
}
