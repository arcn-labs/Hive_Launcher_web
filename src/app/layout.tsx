import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hive Launcher — Fast Native Minecraft Launcher",
  description:
    "Hive Launcher is a fast, native Minecraft launcher built with Rust and Qt 6. Manage instances, explore Modrinth and CurseForge, manage Java, and play faster.",
  icons: {
    icon: [
      { url: "/assets/hive-logo.ico" },
      { url: "/assets/hive-logo-256.png", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={interTight.variable}>
      <body className="min-h-screen bg-black font-sans text-white antialiased">
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
