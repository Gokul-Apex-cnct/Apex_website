import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Apex_CNCT — Custom Software, AI & Digital Solutions",
  description:
    "Apex_CNCT builds custom software, AI solutions, automation systems, web applications, mobile apps, ERP systems, IoT solutions and enterprise software tailored to your business needs. 20+ projects deployed across 10+ cities.",
  keywords: [
    "custom software development",
    "AI solutions",
    "enterprise software",
    "ERP systems",
    "mobile app development",
    "IoT solutions",
    "AI chatbots",
    "business automation",
    "Apex CNCT",
  ],
  authors: [{ name: "Apex_CNCT" }],
  openGraph: {
    title: "Apex_CNCT — Transforming Ideas Into Powerful Digital Products",
    description:
      "Premium custom software, AI, and enterprise solutions for businesses, startups, schools, and organizations.",
    type: "website",
    locale: "en_US",
    siteName: "Apex_CNCT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex_CNCT — Custom Software & AI Solutions",
    description:
      "Custom software, AI solutions, automation and enterprise software tailored to your business.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body
        style={{
          fontFamily: "var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif",
          background: "#05050F",
          color: "#F0F0FF",
          minHeight: "100vh",
          overflowX: "hidden",
        }}
      >
        {children}
      </body>
    </html>
  );
}
