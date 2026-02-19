import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luminoid Enterprises — Freight Aggregation & Logistics Solutions",
  description:
    "Move cargo across 40+ countries with India's trusted freight aggregator. Air, ocean, ground freight, custom clearance, and supply chain solutions — all under one roof.",
  openGraph: {
    title: "Luminoid Enterprises — Freight Aggregation & Logistics Solutions",
    description:
      "Move cargo across 40+ countries with India's trusted freight aggregator. Air, ocean, ground freight, custom clearance, and supply chain solutions.",
    url: "https://luminoidenterprises.com",
    siteName: "Luminoid Enterprises",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luminoid Enterprises — Freight Aggregation & Logistics Solutions",
    description:
      "Move cargo across 40+ countries with India's trusted freight aggregator.",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://luminoidenterprises.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${jakarta.variable}`}>
        {children}
      </body>
    </html>
  );
}
