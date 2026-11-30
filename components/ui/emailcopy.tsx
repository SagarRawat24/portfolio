"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Check } from "lucide-react";

export default function CopyEmailButton({
  email = "sagarrawat2491@gmail.com",
}: {
  email?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const el = document.createElement("textarea");
      el.value = email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.button
      onClick={handleCopy}
      whileTap={{ scale: 0.95 }}
      aria-label="Copy email address"
      className="w-fit  inline-flex items-center gap-2 rounded-sm border shadow-sm border-neutral-200 
      text-neutral-900 dark:border-white/10 dark:bg-white/5
      px-4 py-2 text-sm font-medium dark:text-white transition-colors hover:bg-white/10
       "
    >
      <span>{email}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "check" : "copy"}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.15 }}
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
          ) : (
            <Copy className="h-4 w-4 text-neutral-500 dark:text-neutral-400" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}