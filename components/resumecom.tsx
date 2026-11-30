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
        <motion.div
            initial={{ opacity: 0, filter: "blur(14px)", y: 14 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col h-[calc(100dvh-3.75rem)] max-w-3xl mx-auto px-4 sm:px-0 py-4 overflow-hidden"
        >
            <div className="px-1 sm:px-5 shrink-0">
                <h1 className="text-xl sm:text-2xl font-bold dark:text-gray-100 text-gray-800">
                    Resume
                </h1>
                <p className="text-[13px] sm:text-[14px] font-medium text-gray-500 dark:text-gray-400 mt-1">
                    View and download my professional resume
                </p>
            </div>

            <div className="relative mt-4 mx-1 sm:mx-5 flex-1 min-h-0 rounded-lg border border-gray-200 dark:border-[#2E2E2E] bg-gray-50 dark:bg-[#161616] overflow-hidden shadow-sm">
                {/* Stays pinned while the PDF scrolls underneath */}
                <a
                    href="/resume.pdf"
                    download="Sagar-Rawat-Resume.pdf"
                    aria-label="Download resume"
                    title="Download resume"
                    className="absolute top-3 right-3 sm:right-5 z-10
                        inline-flex items-center justify-center size-10 rounded-md
                        text-gray-700 dark:text-gray-100
                        bg-gray-200/80 dark:bg-white/10 backdrop-blur
                        hover:bg-gray-300 dark:hover:bg-white/20
                        focus-visible:outline-none focus-visible:ring-2
                        focus-visible:ring-gray-400 dark:focus-visible:ring-gray-500
                        transition-colors duration-200 cursor-pointer"
                >
                    <DownloadIcon size={20} />
                </a>

                {/* The scroll container: pages scroll here, not the whole page */}
                <div className="h-full overflow-y-auto overscroll-contain p-2 sm:p-4">
                    <ResumeViewer file="/resume.pdf" />
                </div>
            </div>
        </motion.div>
    )
}