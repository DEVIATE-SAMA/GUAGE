import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { ScanLineOverlay } from "@/components/chrome/ScanLineOverlay";
import { CRTVignette } from "@/components/chrome/CRTVignette";
import { BackgroundChoreographer } from "@/components/chrome/BackgroundChoreographer";
import { PageTransition } from "@/components/chrome/PageTransition";
import { Header } from "@/components/nav/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoJP = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CYBERWEAR // NEO-TOKYO",
  description:
    "Streetwear from Sector 9. Issued for the 2086 incident. EST. 2086 / NEO-TOKYO / GRID.SECTOR.9",
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${notoJP.variable}`}>
      <body className="bg-void text-ink min-h-screen overflow-x-hidden">
        <LenisProvider>
          <BackgroundChoreographer />
          <Header />
          <PageTransition>{children}</PageTransition>
          <ScanLineOverlay />
          <CRTVignette />
          <CustomCursor />
        </LenisProvider>
      </body>
    </html>
  );
}
