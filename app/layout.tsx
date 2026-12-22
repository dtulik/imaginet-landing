import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });

const title = "ImagiNET | Aplikacje, backend .NET i integracje dla firm";
const description =
  "Projektuję i buduję aplikacje, backend .NET oraz integracje dla firm. Od pierwszego szkicu pomysłu po stabilny system na produkcji.";

export const metadata: Metadata = {
  metadataBase: new URL("https://imaginet.pl"),
  alternates: { canonical: "/" },
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "ImagiNET", locale: "pl_PL", type: "website" },
  twitter: { card: "summary_large_image" },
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
