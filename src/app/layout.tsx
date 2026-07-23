import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
// @ts-ignore - allow side-effect import of global CSS without type declarations
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CDC Property Development — Land, structure, and everything after",
  description:
    "CDC Property Development Ltd acquires, designs, finances and builds across residential and commercial sectors, adding measurable value at every stage.",
  openGraph: {
    title: "CDC Property Development",
    description: "Land, structure, and everything after.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${mono.variable}`}>
      <body className="bg-slate font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}