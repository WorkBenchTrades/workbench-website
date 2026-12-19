import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.workbenchtrades.co.uk"),
  title: "WorkBench — Built by a tradesman. Made for every trade.",
  description:
    "Whether you're a sole trader in any trade or a small building firm, WorkBench runs your jobs from your phone. Plan the job in phases, keep photos and hours in one place, and always know what's left to invoice.",
  openGraph: {
    title: "WorkBench — Built by a tradesman. Made for every trade.",
    description:
      "Plan the job in phases, keep photos and hours in one place, and always know what's left to invoice. £19 a month, 30-day free trial.",
    url: "https://www.workbenchtrades.co.uk",
    siteName: "WorkBench",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "WorkBench — Built by a tradesman. Made for every trade.",
    description:
      "Plan the job in phases, keep photos and hours in one place, and always know what's left to invoice.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
