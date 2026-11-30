'use client'

import { useEffect, useRef, useState } from "react"
import { Document, Page, pdfjs } from "react-pdf"
import "react-pdf/dist/Page/AnnotationLayer.css"
import "react-pdf/dist/Page/TextLayer.css"

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString()

const MAX_PAGE_WIDTH = 800

export  function ResumeViewer({ file }: { file: string }) {
    const wrapperRef = useRef<HTMLDivElement>(null)
    const [width, setWidth] = useState<number>()
    const [numPages, setNumPages] = useState(0)

    // Track container width so pages always fit the screen
    useEffect(() => {
        const el = wrapperRef.current
        if (!el) return
        const ro = new ResizeObserver(([entry]) => {
            setWidth(Math.min(entry.contentRect.width, MAX_PAGE_WIDTH))
        })
        ro.observe(el)
        return () => ro.disconnect()
    }, [])

    return (
        <div ref={wrapperRef} className="w-full">
            <Document
                file={file}
                onLoadSuccess={({ numPages }) => setNumPages(numPages)}
                loading={
                    <p className="py-20 text-center text-[13px] text-gray-500 dark:text-gray-400">
                        Loading resume…
                    </p>
                }
                error={
                    <p className="py-20 text-center text-[13px] text-red-500">
                        Failed to load resume.
                    </p>
                }
                className="flex flex-col items-center gap-4"
            >
                {width &&
                    Array.from({ length: numPages }, (_, i) => (
                        <Page
                            key={i}
                            pageNumber={i + 1}
                            width={width}
                            renderTextLayer
                            renderAnnotationLayer
                            className="overflow-hidden rounded-md shadow-md"
                        />
                    ))}
            </Document>
        </div>
    )
}