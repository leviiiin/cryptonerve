import type { Metadata } from "next";
import { VT323, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/layouts/Header";
import SearchModal from "@/widgets/SearchModal";
import { SearchProvider } from "@/provider/SearchProvider";

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
});

const shareTechMono = Share_Tech_Mono({
  variable: "--font-courier",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "CryptoNerve - Crypto Screener",
  description: "Crypto Screener App with a built-in High-Frequency Terminal & Dashboard",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${vt323.variable} ${shareTechMono.variable}`}
      >
        <SearchProvider>
          <Header />
          <SearchModal />
          {children}
        </SearchProvider>
      </body>
    </html>
  );
}
