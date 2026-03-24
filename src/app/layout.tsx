import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DocuMate — Documentation in Seconds",
  description: "Drop a GitHub URL. Get a production-ready README instantly. No config. No signup. Just docs.",
  keywords: ["documentation", "readme", "github", "ai", "developer tools"],
  authors: [{ name: "Zen" }],
  openGraph: {
    title: "DocuMate — Documentation in Seconds",
    description: "Drop a GitHub URL. Get a production-ready README instantly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}