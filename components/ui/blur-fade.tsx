'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const titles = [
  'Full Stack Engineer',
  'Cloud & DevOps Engineer',
  'Open Source Contributor',
]

export default function BlurFadeLoop() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative ml-1 h-5 w-full">
      {/* ↑ fixed height matches your text-xs line-height, overflow hidden prevents any bleed */}
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          className="absolute inset-0 text-[12px]  dark:text-gray-300 font-medium text-gray-500 whitespace-nowrap"
          // ↑ absolute removes it from flow entirely — no layout shift possible
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {titles[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}