import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata = {
  title: "Hon. Anne Wanjiku Mugo Muratha | Woman Representative, Kiambu",
  description:
    "Official campaign website for Hon. Anne Wanjiku Mugo Muratha, County Woman Representative for Kiambu and a champion for families, women and youth.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}
