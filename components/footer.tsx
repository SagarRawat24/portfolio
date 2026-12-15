// components/Footer.tsx
// Install: npm i react-icons
// Works with next-themes (class strategy) + Tailwind `dark:` variants.

import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import CopyEmailButton from "./ui/emailcopy";
import ViewCounter from "./view-counter";

const SOCIALS = {
  github: "https://github.com/your-username",
  x: "https://x.com/your-handle",
  linkedin: "https://linkedin.com/in/your-handle",
};

const iconButton =
  "inline-flex h-10 w-10 items-center justify-center rounded-sm border " +
  "border-neutral-200 bg-white/60 text-neutral-600 " +
  "dark:border-white/10 dark:bg-white/3 dark:text-neutral-400 " +
  "transition-colors hover:text-neutral-900 hover:border-neutral-300 " +
  "dark:hover:text-white dark:hover:border-white/25 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 " +
  "dark:focus-visible:ring-white focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className={"relative w-full border-t border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950"
      }
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-4 px-8 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10">
        {/* Left: copy */}
        <div className="font-mono text-sm leading-relaxed">
          <p className="text-neutral-900 dark:text-neutral-100">© {year} Sagar Rawat</p>
          <p className="text-neutral-500 dark:text-neutral-400">
            Built with Procastination, late nights
          </p>
        </div>

        {/* Right: links */}
        
          {/* Simple GitHub button: solid, no glow */}
          
          
          <CopyEmailButton/>
          
          
        
      </div>
      <div className="mx-auto max-w-2xl px-8 pb-6 sm:px-10">
        <ViewCounter />
      </div>
    </footer>
  );
}
