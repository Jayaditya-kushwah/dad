'use client'

import React, { useRef, useCallback, useEffect } from 'react'
import { usePageFlip } from '@/hooks/usePageFlip'
import { useAudio } from '@/hooks/useAudio'
import { pages } from '@/lib/content'

/**
 * PageFlip is a non-visual controller component that wires together
 * BookProvider state changes with audio crossfades.
 * The actual GSAP animation is triggered imperatively on the Page mesh via ref
 * from the Book component. This component handles the state machine side.
 */
export function usePageFlipController() {
  const { currentPage, direction, isFlipping, setIsFlipping, totalPages } = usePageFlip()
  const { crossfadeTo, isPlaying, play, hasInteracted } = useAudio()
  const prevPageRef = useRef(currentPage)

  const handlePageChange = useCallback(
    (newPage: number, dir: 'forward' | 'backward') => {
      void dir
      const page = pages[newPage]
      if (!page) return

      // Crossfade audio if the new page has a track override
      if (page.audioTrackId && hasInteracted && isPlaying) {
        crossfadeTo(page.audioTrackId)
      }

      prevPageRef.current = newPage
    },
    [crossfadeTo, hasInteracted, isPlaying]
  )

  useEffect(() => {
    if (currentPage !== prevPageRef.current) {
      handlePageChange(currentPage, direction)
    }
  }, [currentPage, direction, handlePageChange])

  return {
    currentPage,
    direction,
    isFlipping,
    setIsFlipping,
    totalPages,
    handlePageChange,
  }
}

// Re-export for convenience
export { usePageFlip } from '@/hooks/usePageFlip'
