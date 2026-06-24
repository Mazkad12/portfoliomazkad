import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Muhammad Azka Darmawan | Cybersecurity Specialist",
  description: "Portfolio of Muhammad Azka Darmawan, a Cybersecurity Specialist and IT Student.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth antialiased`}>
      <body className="bg-[#050505] text-gray-100 font-sans min-h-screen">
        {children}
      </body>
    </html>
  );
}
