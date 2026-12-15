import Providers from "./provider";
import Snowfall from "@/components/snowfall";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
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
