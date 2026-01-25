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
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VoltaLabs — Applied AI Research & Product Lab",
  description:
    "VoltaLabs is an independent AI lab building practical AI systems, SaaS products, and real-world experiments that help businesses and founders move faster.",
  keywords: [
    "AI lab",
    "artificial intelligence",
    "SaaS products",
    "AI research",
    "startup studio",
    "machine learning",
    "automation",
  ],
  authors: [{ name: "VoltaLabs" }],
  openGraph: {
    title: "VoltaLabs — Applied AI Research & Product Lab",
    description:
      "Building practical AI systems, SaaS products, and real-world experiments.",
    type: "website",
    locale: "en_US",
    siteName: "VoltaLabs",
  },
  twitter: {
    card: "summary_large_image",
    title: "VoltaLabs — Applied AI Research & Product Lab",
    description:
      "Building practical AI systems, SaaS products, and real-world experiments.",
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
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
