'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAudio } from '@/hooks/useAudio'
import { tracks } from '@/lib/content'
import { cn } from '@/lib/utils'

export function AudioPlayer() {
  const { isPlaying, currentTrackId, volume, toggle, setVolume } = useAudio()
  const [hovered, setHovered] = useState(false)

  const currentTrack = tracks.find((t) => t.id === currentTrackId)

  return (
    <div
      className="fixed bottom-8 left-8 z-50 flex items-end gap-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Pulsing dot / play-pause button */}
      <button
        onClick={toggle}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        className="w-3 h-3 rounded-full relative focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        <span
          className={cn(
            'absolute inset-0 rounded-full bg-amber-400',
            isPlaying && 'animate-ping opacity-40'
          )}
        />
        <span className="absolute inset-0 rounded-full bg-amber-400" />
      </button>

      {/* Expanded controls on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex items-center gap-3 bg-[#1A1510]/80 backdrop-blur-md border border-[#F7F0E3]/10 rounded-lg px-4 py-2"
          >
            {currentTrack && (
              <span className="text-[11px] tracking-[0.15em] uppercase text-[#F7F0E3]/60 whitespace-nowrap font-inter">
                {currentTrack.title}
              </span>
            )}

            {/* Volume slider */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[#F7F0E3]/40 font-inter">VOL</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-20 h-px accent-amber-400 cursor-pointer"
                aria-label="Volume"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
