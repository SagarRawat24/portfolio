'use client'

import dynamic from "next/dynamic"
import { motion } from "motion/react"
import { DownloadIcon } from "./ui/download"

const ResumeViewer = dynamic(
    () => import("./ui/resumeviewer").then((mod) => mod.ResumeViewer),
    {
        ssr: false,
        loading: () => (
            <p className="py-20 text-center text-[13px] text-gray-500 dark:text-gray-400">
                Loading resume…
            </p>
        ),
    }
)

export default function Resume() {
    return (
        // FIX 1: removed `h-[calc(100dvh-3.75rem)]` and `overflow-hidden`.
        // The page now grows with its content and scrolls normally.
        <motion.div
            initial={{ opacity: 0, filter: "blur(14px)", y: 14 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex max-w-3xl flex-col px-4 py-4 pb-10 sm:px-0"
        >
            {/* Header: title on the left, download button on the right.
                Moved out of the card so it no longer overlaps the resume. */}
            <div className="flex items-start justify-between gap-3 px-1 sm:px-5">
                <div>
                    <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100 sm:text-2xl">
                        Resume
                    </h1>
                    <p className="mt-1 text-[13px] font-medium text-gray-500 dark:text-gray-400 sm:text-[14px]">
                        View and download my professional resume
                    </p>
                </div>

                <a
                    href="/resume.pdf"
                    download="Sagar-Rawat-Resume.pdf"
                    aria-label="Download resume"
                    title="Download resume"
                    className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md
                        bg-gray-200/80 text-gray-700 transition-colors duration-200
                        hover:bg-gray-300
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400
                        dark:bg-white/10 dark:text-gray-100 dark:hover:bg-white/20 dark:focus-visible:ring-gray-500"
                >
                    <DownloadIcon size={20} />
                </a>
            </div>

            {/* FIX 2: removed `flex-1 min-h-0 overflow-hidden` and the inner
                `h-full overflow-y-auto` wrapper. The card now wraps the PDF
                at its natural height, so there is no empty gray space. */}
            <div className="mx-1 mt-4 rounded-lg border border-gray-200 bg-gray-50 p-2 shadow-sm dark:border-[#2E2E2E] dark:bg-[#161616] sm:mx-5 sm:p-4">
                <ResumeViewer file="/resume.pdf" />
            </div>
        </motion.div>
    )
}