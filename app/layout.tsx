import React from "react";
import type { Metadata } from "next";
import Head from "next/head";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "My Spotify Playlists",
  description:
    "Discover and share amazing Spotify playlists - Artists, Moods, and Mix collections",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <Head>
        <link rel="stylesheet" href="https://s.pageclip.co/v1/pageclip.css" media="screen" />
        <script src="https://s.pageclip.co/v1/pageclip.js" defer></script>
      </Head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
