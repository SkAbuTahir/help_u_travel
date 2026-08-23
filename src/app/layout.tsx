import type { Metadata } from "next";
import { Cinzel, Montserrat } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "TRIP5IVE — Discover India's Finest Horizons",
  description: "Curated stays, handpicked experiences and seamless planning.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cinzel.variable} ${montserrat.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#0f0f0f] text-white overflow-x-hidden font-[family-name:var(--font-montserrat)]">
        {children}
      </body>
    </html>
  );
}
