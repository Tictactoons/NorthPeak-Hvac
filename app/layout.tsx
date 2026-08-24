import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Footer from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: {
    default: "NorthPeak Heating & Air",
    template: "%s | NorthPeak Heating & Air",
  },
  description:
    "Professional HVAC, heating, cooling, and plumbing services for comfortable, efficient homes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}>
      <body className="min-h-full flex flex-col max-w-7xl mx-auto">
        <Navbar />
        {children}
        <Footer />
        </body>
    </html>
  );
}
