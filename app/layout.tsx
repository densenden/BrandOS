import type { Metadata } from "next";
import { Cabin, Fira_Code } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const cabin = Cabin({
  variable: "--font-cabin",
  subsets: ["latin"],
  display: "swap",
  style: ["normal"], // No italics as requested
  axes: ["wdth"], // Enable variable width axis
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brand OS - Studio Sen",
  description:
    "Brand Operating System - The single source of truth for brand intelligence",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cabin.variable} ${firaCode.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
