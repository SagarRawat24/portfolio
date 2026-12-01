"use client";

import { useTheme } from "next-themes";
import { SunMediumIcon } from "./ui/sun-medium";
import { MoonIcon } from "./ui/moon";

export default function DarkMode() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="rounded-sm p-2 transition-all duration-300 hover:bg-zinc-200 dark:hover:bg-white/10"
      aria-label="Toggle theme"
    >
      {/* Light mode shows the moon, dark mode shows the sun */}
      <MoonIcon size={16} className="text-black/60 dark:hidden" />
      <SunMediumIcon size={16} className="hidden text-white dark:block" />
    </button>
  );
}