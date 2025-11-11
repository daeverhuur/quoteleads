import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "QuoteLeads - AI Lead Generation",
  description: "AI Prepares. You Approve. Leads Convert. The only AI lead generation system built for business owners.",
  keywords: ["AI", "lead generation", "email automation", "Rentman integration"],
  openGraph: {
    title: "QuoteLeads - AI Lead Generation",
    description: "AI Prepares. You Approve. Leads Convert.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuoteLeads - AI Lead Generation",
    description: "AI Prepares. You Approve. Leads Convert.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}

