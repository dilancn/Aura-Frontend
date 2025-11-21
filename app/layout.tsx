import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { ShopProvider } from "@/context/ShopContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aura - Visualize the Future",
  description: "A cutting-edge startup specializing in generative AI and data visualization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        <ShopProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}


