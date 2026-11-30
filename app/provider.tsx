"use client";

import { ThemeProvider } from "next-themes";


export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  // ✅ Create stable query client
 

  return (
      <ThemeProvider attribute="class" enableSystem>
        {children}
      </ThemeProvider>
    
  );
}