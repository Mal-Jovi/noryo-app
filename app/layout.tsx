import type { Metadata } from "next";
import { ApolloClientProvider } from "./api/ApolloClientProvider";
import { Geist, Geist_Mono } from "next/font/google";
import { WindowControls } from "../components/WindowControls";
import { StartupDisclaimer } from "../components/StartupDisclaimer";

import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Noryo",
  description: "Noryo healthcare management application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/dau4ouf.css" />
      </head>
      <body className="app-container">
        <StartupDisclaimer>
          <div data-tauri-drag-region className="drag-bar">
            <WindowControls />
          </div>
          <ApolloClientProvider>{children}</ApolloClientProvider>
          <span
            className="app-info-icon"
            role="img"
            aria-label="App information"
          >
            <span aria-hidden="true">i</span>
          </span>
        </StartupDisclaimer>
      </body>
    </html>
  );
}
