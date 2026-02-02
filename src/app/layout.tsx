import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomBar } from "@/components/BottomBar";
import { LoadingProvider } from "@/components/LoadingContext";
import { LoadingGate } from "@/components/LoadingGate";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Microbase Computers",
  description:
    "Est. 1996 — IT solutions for Enterprise to SOHO. HP, Intel, IBM partner. Servers, workstations, desktops, notebooks, networking, AMC.",
  icons: {
    icon: "/logo-transparent.png",
    apple: "/logo-transparent.png",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    viewportFit: "cover",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="min-h-screen flex flex-col font-sans relative overflow-x-hidden bg-black text-base touch-manipulation selection:bg-brand-red/20">
        <LoadingProvider>
          <LoadingGate bottomBar={<BottomBar />}>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </LoadingGate>
        </LoadingProvider>
      </body>
    </html>
  );
}
