import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./Providers";
import { ReactNode } from "react";
// 1. Import your new Header component here
import Header from "@/components/Headers"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tsender",
  description: "Web3 Coffee Funding App",
};

export default function RootLayout(props: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        {/* Everything inside Providers has access to the Blockchain */}
        <Providers>
          {/* 2. Place the Header here so it shows on every page */}
          <Header />
          
          <div className="p-4">
            {/* <p className="text-sm text-gray-500">Hi from BlockChain Kobolo</p> */}
            {props.children}
          </div>
        </Providers>
      </body>
    </html>
  );
}