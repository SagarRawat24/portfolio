"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import DarkMode from "./darkmode";

const links = [
    { href: "/", label: "Home" },
    { href: "/project", label: "Project" },
    { href: "/resume", label: "Resume" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    // Lock body scroll + close on Escape while open
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const linkClass = (href: string) =>
        `text-[15px] font-medium transition-colors ${
            pathname === href
                ? "text-neutral-900 dark:text-neutral-100"
                : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
        }`;

    return (
        <>
            <header className="sticky top-0 z-50 h-16 w-full bg-background/80 backdrop-blur-lg">
                <div className="mx-auto flex h-full max-w-2xl items-center justify-between px-4 sm:px-6">
                    <Link href="/" className="shrink-0">
                        <img
                            src="/Lightban.png"
                            referrerPolicy="no-referrer"
                            alt="Sagar Rawat"
                            className="size-10 rounded-full object-cover dark:hidden"
                        />
                        <img
                            src="/Darkban.png"
                            referrerPolicy="no-referrer"
                            alt="Sagar Rawat"
                            className="hidden size-10 rounded-full object-cover dark:block"
                        />
                    </Link>

                    <div className="flex items-center gap-4 sm:gap-7">
                        <nav className="hidden items-center gap-7 sm:flex">
                            {links.map((l) => (
                                <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                                    {l.label}
                                </Link>
                            ))}
                        </nav>

                        <DarkMode />

                        <button
                            type="button"
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={open}
                            className="-mr-1.5 rounded-md p-1.5 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 sm:hidden"
                        >
                            <Menu className="size-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Drawer lives OUTSIDE <header> so the header's backdrop-blur
                doesn't become the containing block for these fixed elements */}
            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            key="overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => setOpen(false)}
                            className="fixed inset-0 z-[60] bg-black/50 sm:hidden"
                            aria-hidden
                        />
                        <motion.aside
                            key="drawer"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Navigation menu"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "tween", ease: "easeOut", duration: 0.25 }}
                            className="fixed inset-y-0 right-0 z-[70] flex w-64 max-w-[80vw] flex-col border-l bg-background p-5 shadow-xl sm:hidden"
                        >
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-label="Close menu"
                                className="ml-auto rounded-md p-1.5 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
                            >
                                <X className="size-5" />
                            </button>

                            <nav className="mt-6 flex flex-col">
                                {links.map((l) => (
                                    <Link
                                        key={l.href}
                                        href={l.href}
                                        onClick={() => setOpen(false)}
                                        className={`border-b py-4 text-base ${linkClass(l.href)}`}
                                    >
                                        {l.label}
                                    </Link>
                                ))}
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}