import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./global.css";
import Transition from "@/components/transition";
import { SpeedInsights } from "@vercel/speed-insights/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

{/* Font change later to something interesting? */}
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Harvest",
  description: "Where delicious flavours meet healthy ingredients",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-theme="coffee" lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased"`}
      >
        <Transition>
          {children}
        </Transition>
        <SpeedInsights />
      </body>
    </html>
  );
}
