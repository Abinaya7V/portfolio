import type { Metadata } from "next";
import { Inter_Tight, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { SITE_CONTENT } from "@/lib/content";
import CustomCursor from "@/components/CustomCursor";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter-tight",
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_CONTENT.brand.title,
  description: SITE_CONTENT.brand.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interTight.variable} ${pinyonScript.variable}`}>
      <body className="font-sans antialiased bg-page text-ink selection:bg-slate/30 selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-slate"
        >
          Skip to content
        </a>
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
