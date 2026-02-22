import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Nova AgriSense - Rwanda Farming Assistant",
  description: "AI-powered farming assistant for Rwandan farmers using Amazon Nova. Ask in Kinyarwanda or English, upload crop photos, get voice guidance.",
  keywords: ["Rwanda", "farming", "AI", "agriculture", "Amazon Nova", "Kinyarwanda", "crops"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Nova AgriSense - Rwanda Farming Assistant",
    description: "Smart farming assistant for Rwandan farmers using Amazon Nova AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}