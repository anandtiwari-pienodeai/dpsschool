import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { schoolInfo } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${schoolInfo.name} | ${schoolInfo.tagline}`,
    template: `%s | ${schoolInfo.name}`,
  },
  description: `${schoolInfo.name} is a CBSE-affiliated co-educational school in ${schoolInfo.location.full}, established in ${schoolInfo.established}. Offering quality education for Classes 1–10.`,
  keywords: [
    "Dwivedi Paradise English High School",
    "CBSE school Jaunpur",
    "school Mungra Badshahpur",
    "DPEHS",
    "best school Jaunpur",
    "co-educational school UP",
  ],
  openGraph: {
    title: schoolInfo.name,
    description: schoolInfo.tagline,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
