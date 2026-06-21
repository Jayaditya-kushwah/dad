'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { preloadImages } from '@/lib/content'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const startTime = Date.now()
    const MIN_DISPLAY = 1500

    // Simulate progress while images preload
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 85) {
          clearInterval(interval)
          return p
        }
        return p + Math.random() * 8
      })
    }, 120)

    preloadImages().then(() => {
      clearInterval(interval)
      setProgress(100)

      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, MIN_DISPLAY - elapsed)

      setTimeout(() => {
        setVisible(false)
        setTimeout(onComplete, 700)
      }, remaining)
    })

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-[#0D0B08]"
        >
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="font-playfair text-[clamp(2.5rem,6vw,5rem)] font-light tracking-[0.08em] text-[#F7F0E3] mb-16"
          >
            Our Story
          </motion.h1>

          <div className="w-64 h-px bg-[#F7F0E3]/10 relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-amber-400"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-8 text-xs tracking-[0.2em] uppercase text-[#F7F0E3]/40 font-inter"
          >
            Loading memories
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
