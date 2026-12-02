import type { Metadata } from "next";
import { Inter, Playfair_Display, Fraunces, Mukta } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
// Kala Katha type (consumer/artist apps) — used by the admin console.
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const mukta = Mukta({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-mukta" });

export const metadata: Metadata = {
  title: "KalaSetu Co - National Digital Art Marketplace",
  description: "Empowering Indian artists at kalasetuco.com to showcase and sell their traditional and modern digital creations.",
  metadataBase: new URL("https://kalasetuco.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${fraunces.variable} ${mukta.variable}`}>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
