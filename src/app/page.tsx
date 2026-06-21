'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { LoadingScreen } from '@/components/ui/LoadingScreen'

export default function LandingPage() {
  const router = useRouter()
  const [loaded, setLoaded] = useState(false)

  const handleLoaded = () => {
    setLoaded(true)
  }

  const handleEnter = () => {
    router.push('/book')
  }

  if (!loaded) {
    return <LoadingScreen onComplete={handleLoaded} />
  }

  return (
    <main className="fixed inset-0 flex flex-col items-center justify-center bg-[#0D0B08] overflow-hidden">
      {/* Background bokeh circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${80 + i * 40}px`,
              height: `${80 + i * 40}px`,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              background: `radial-gradient(circle, rgba(251,191,36,${0.03 + i * 0.01}) 0%, transparent 70%)`,
              filter: 'blur(40px)',
            }}
            animate={{
              x: [0, 10, -5, 0],
              y: [0, -8, 5, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 text-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="flex flex-col items-center gap-4"
        >
          <p className="text-[11px] tracking-[0.35em] uppercase text-[#F7F0E3]/40 font-inter">
            A collection of moments
          </p>
          <h1 className="font-playfair font-light text-[clamp(3rem,8vw,6rem)] tracking-[0.08em] text-[#F7F0E3] leading-none">
            Our Story
          </h1>
          <div className="w-24 h-px bg-amber-400/40 my-4" />
          <p className="text-[13px] leading-[1.9] tracking-[0.05em] text-[#F7F0E3]/50 max-w-[340px] font-inter">
            An interactive memory book. Flip through photographs, letters,
            milestones, and the moments that shaped us.
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleEnter}
          className="mt-8 px-10 py-4 border border-[#F7F0E3]/20 text-[12px] tracking-[0.25em] uppercase text-[#F7F0E3]/70 font-inter hover:border-amber-400/50 hover:text-[#F7F0E3] transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          Open the book
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-[10px] tracking-[0.2em] uppercase text-[#F7F0E3]/30 font-inter"
        >
          Scroll, swipe, or use arrow keys to navigate
        </motion.p>
      </div>
    </main>
  )
}
