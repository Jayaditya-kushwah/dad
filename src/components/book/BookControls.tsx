'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { usePageFlip } from '@/hooks/usePageFlip'
import { useKeyboardNav } from '@/hooks/useKeyboardNav'
import { useSwipeGesture } from '@/hooks/useSwipeGesture'
import { useAudio } from '@/hooks/useAudio'
import { cn } from '@/lib/utils'
import type { LayoutMode } from '@/types/book'

interface BookControlsProps {
  layoutMode: LayoutMode
  containerRef: React.RefObject<HTMLDivElement | null>
}

const SWIPE_THRESHOLD_FOLD = 60
const SWIPE_THRESHOLD_STANDARD = 50

export function BookControls({ layoutMode, containerRef }: BookControlsProps) {
  const { currentPage, totalPages, isFlipping, goNext, goPrev } = usePageFlip()
  const { toggle, markInteracted, hasInteracted } = useAudio()
  const [uiVisible, setUiVisible] = useState(false)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isFold = layoutMode === 'fold-inner' || layoutMode === 'fold-cover'

  const swipeMin = isFold ? SWIPE_THRESHOLD_FOLD : SWIPE_THRESHOLD_STANDARD

  // Trigger first interaction audio unlock
  const handleInteraction = useCallback(() => {
    if (!hasInteracted) {
      markInteracted()
    }
  }, [hasInteracted, markInteracted])

  // Show UI on mouse move near edges, hide after 3s idle
  const showUI = useCallback(() => {
    setUiVisible(true)
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    idleTimerRef.current = setTimeout(() => setUiVisible(false), 3000)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener('mousemove', showUI)
    container.addEventListener('touchstart', showUI, { passive: true })
    container.addEventListener('click', handleInteraction)
    container.addEventListener('keydown', handleInteraction)

    return () => {
      container.removeEventListener('mousemove', showUI)
      container.removeEventListener('touchstart', showUI)
      container.removeEventListener('click', handleInteraction)
      container.removeEventListener('keydown', handleInteraction)
    }
  }, [containerRef, showUI, handleInteraction])

  useEffect(() => {
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    }
  }, [])

  const handleNext = useCallback(() => {
    handleInteraction()
    if (!isFlipping) goNext()
  }, [handleInteraction, isFlipping, goNext])

  const handlePrev = useCallback(() => {
    handleInteraction()
    if (!isFlipping) goPrev()
  }, [handleInteraction, isFlipping, goPrev])

  const handlePlayPause = useCallback(() => {
    handleInteraction()
    toggle()
  }, [handleInteraction, toggle])

  // Keyboard navigation
  useKeyboardNav({
    onNext: handleNext,
    onPrev: handlePrev,
    onPlayPause: handlePlayPause,
    enabled: true,
  })

  // Swipe gesture
  useSwipeGesture(containerRef, {
    onSwipeLeft: handleNext,
    onSwipeRight: handlePrev,
    minDistance: swipeMin,
    enabled: true,
  })

  const canPrev = currentPage > 0
  const canNext = currentPage < totalPages - 1

  // On fold-inner, keep buttons at viewport edges (not near hinge)
  const leftBtnPos = layoutMode === 'fold-inner' ? 'left-4' : 'left-6'
  const rightBtnPos = layoutMode === 'fold-inner' ? 'right-4' : 'right-6'

  const buttonBase = cn(
    'w-12 h-12 flex items-center justify-center rounded-full',
    'bg-[#1A1510]/50 backdrop-blur-sm border border-[#F7F0E3]/10',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400',
    'transition-all duration-300 hover:bg-[#1A1510]/80'
  )

  return (
    <>
      {/* Previous button */}
      <motion.div
        animate={{ opacity: uiVisible && canPrev && !isFlipping ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className={cn('fixed top-1/2 -translate-y-1/2 z-50', leftBtnPos)}
        style={{ pointerEvents: uiVisible && canPrev && !isFlipping ? 'auto' : 'none' }}
      >
        <button
          onClick={handlePrev}
          disabled={!canPrev || isFlipping}
          aria-label="Previous page"
          className={buttonBase}
        >
          <ChevronLeft className="w-5 h-5 text-[#F7F0E3]" strokeWidth={1.5} />
        </button>
      </motion.div>

      {/* Next button */}
      <motion.div
        animate={{ opacity: uiVisible && canNext && !isFlipping ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className={cn('fixed top-1/2 -translate-y-1/2 z-50', rightBtnPos)}
        style={{ pointerEvents: uiVisible && canNext && !isFlipping ? 'auto' : 'none' }}
      >
        <button
          onClick={handleNext}
          disabled={!canNext || isFlipping}
          aria-label="Next page"
          className={buttonBase}
        >
          <ChevronRight className="w-5 h-5 text-[#F7F0E3]" strokeWidth={1.5} />
        </button>
      </motion.div>
    </>
  )
}
