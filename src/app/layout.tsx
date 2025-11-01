import type { Metadata } from "next";
import { Parkinsans } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LayoutWrapper from "./LayoutWrapper";

const parkinsans = Parkinsans({
  subsets: ["latin"],
  display: "swap",
});


export const metadata: Metadata = {
  title: "Book Kart",
  description: "E-Commerce platform to buy and sell books",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={parkinsans.className}
      >
        <LayoutWrapper>

          <Header/>
        {children}
        <Footer/>
        </LayoutWrapper>
      </body>
    </html>
  );
}
