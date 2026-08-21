import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/ui/BottomNav";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KIITOGRAM",
  description: "Campus Network for KIIT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        
        {/* সবার নিচে নেভিগেশন বার */}
        <BottomNav />
      </body>
    </html>
  );
}