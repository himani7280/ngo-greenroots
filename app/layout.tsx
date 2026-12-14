import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import "./globals.css";
import Header from "@/components/chrome/Header";
import Footer from "@/components/chrome/Footer";
import { BackToTop, InitialLoader, ScrollProgress } from "@/components/chrome/Extras";
import { chrome, fonts } from "@/data/data";

export const metadata: Metadata = {
  title: { default: chrome.metadata.title, template: `%s | ${chrome.brandName}` },
  description: chrome.metadata.description,
};
export const viewport: Viewport = { themeColor: "#0a1f14" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" style={fonts.variables as CSSProperties}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fonts.stylesheet} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <InitialLoader />
        <ScrollProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
