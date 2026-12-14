import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import Providers from "./provider";
import Snowfall from "@/components/snowfall";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip"
const grotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["100","300","400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-grotesk",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={grotesk.variable}
    >
      <body>
        <Providers>
          <Snowfall />
          <TooltipProvider>
          {children}
          </TooltipProvider>
        </Providers>
      </body>
    </html>
  );
}
