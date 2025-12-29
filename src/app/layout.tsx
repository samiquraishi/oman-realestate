import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

// Import Layout Components
import Header from "@/components/layout/Navbar"; 
import Footer from "@/components/layout/Footer";

// Configure Luxury Fonts
const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({ 
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al-Wigha | Premium Real Estate",
  description: "Find your dream property in Oman without brokerage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lato.variable} font-sans antialiased bg-stone-50 text-stone-900 flex flex-col min-h-screen`}>
        {/* Header stays at the top */}
        <Header />
        
        {/* Main Content expands to fill available space */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer stays at the bottom */}
        <Footer />
      </body>
    </html>
  );
}