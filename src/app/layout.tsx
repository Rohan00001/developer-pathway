
import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  DM_Mono,
} from "next/font/google";

import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Developer | Pathway of Divine Creation",
  description:
    "Discover the Pathway of Divine Creation. Explore the sequences, authorities, rituals, and mysteries of The Developer.",

  applicationName: "The Developer",

  keywords: [
    "The Developer",
    "Pathway of Divine Creation",
    "Lord of the Mysteries",
    "Sequences",
    "Mystical Pathway",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cinzel.variable} ${cormorant.variable} ${dmMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
