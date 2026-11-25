
import {
  Geist,
  Geist_Mono,
  Cormorant_Garamond,
  Source_Serif_4,
} from "next/font/google";

import "./globals.css";

import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
});


const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["300"],
  style: ["normal"],
});



export const metadata = {
  title: "Bixzo - Modern eCommerce Store",
  description: "Explore top electronics, apparel, and lifestyle accessories.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorantGaramond.variable} ${sourceSerif.variable}`}
    >
      <body
        style={{
          backgroundColor: "#5C1628",
          margin: 0,
          minHeight: "100vh",
        }}
      >
        <Providers>
          <Header />

          <main>{children}</main>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
