import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter-var", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-var",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"]
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-var",
  display: "swap",
  weight: ["300", "400", "500"]
});

export const metadata: Metadata = {
  title: "Apex_CNCT — Custom Software & AI Solutions",
  description: "Apex_CNCT builds custom software, AI solutions, automation systems, web & mobile applications, ERP, IoT solutions and enterprise software. 20+ projects deployed across 10+ cities.",
  keywords: ["custom software", "AI solutions", "enterprise software", "ERP", "mobile apps", "IoT", "AI chatbots", "Apex CNCT"],
  openGraph: { title: "Apex_CNCT — Transforming Ideas Into Digital Products", description: "Custom software, AI & enterprise solutions.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}

