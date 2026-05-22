import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Rolling Reflections Mobile Detailing | Philadelphia & South Jersey",
    template: "%s | Rolling Reflections Mobile Detailing",
  },
  description:
    "Professional mobile detailing in Philadelphia, PA and South Jersey. Interior & exterior detailing — we come to you. Call (267) 595-1128 or (973) 388-1458.",
  keywords: [
    "mobile detailing Philadelphia",
    "mobile detailing South Jersey",
    "car detailing Philadelphia PA",
    "auto detailing South Jersey",
    "Rolling Reflections Mobile Detailing",
    "interior detailing Philadelphia",
    "exterior detailing South Jersey",
    "mobile car wash Philadelphia",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-dark text-white`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
