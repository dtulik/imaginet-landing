import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "ImagiNET | Aplikacje, backend .NET i integracje dla firm",
  description:
    "Projektuję i buduję aplikacje, backend .NET oraz integracje dla firm. Od pierwszego szkicu pomysłu po stabilny system na produkcji.",
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className={`${geistSans.variable} ${geistMono.variable} bg-[#05060a]`}>
      <body>{children}</body>
    </html>
  );
}
