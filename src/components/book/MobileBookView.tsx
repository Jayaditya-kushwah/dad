'use client'

import React, { useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePageFlip } from '@/hooks/usePageFlip'
import { useSwipeGesture } from '@/hooks/useSwipeGesture'
import { useAudio } from '@/hooks/useAudio'
import { pages } from '@/lib/content'
import { CoverPage } from '@/components/pages/CoverPage'
import { PhotoPage } from '@/components/pages/PhotoPage'
import { VideoPage } from '@/components/pages/VideoPage'
import { LetterPage } from '@/components/pages/LetterPage'
import { TimelinePage } from '@/components/pages/TimelinePage'
import { MilestonePage } from '@/components/pages/MilestonePage'
import { MobileNav } from '@/components/ui/MobileNav'
import { ProgressIndicator } from '@/components/ui/ProgressIndicator'
import { AudioPlayer } from '@/components/ui/AudioPlayer'
import type { BookPage, LayoutMode } from '@/types/book'
import { cn } from '@/lib/utils'

interface MobileBookViewProps {
  layoutMode: LayoutMode
}

function renderPage(page: BookPage, isActive: boolean, layoutMode: LayoutMode) {
  switch (page.type) {
    case 'cover':
      return <CoverPage page={page} isActive={isActive} />
    case 'photo':
      return <PhotoPage page={page} isActive={isActive} />
    case 'video':
      return <VideoPage page={page} isActive={isActive} />
    case 'letter':
      return <LetterPage page={page} isActive={isActive} />
    case 'timeline':
      return <TimelinePage page={page} isActive={isActive} layoutMode={layoutMode} />
    case 'milestone':
      return <MilestonePage page={page} isActive={isActive} />
    default:
      return null
  }
}

export function MobileBookView({ layoutMode }: MobileBookViewProps) {
  const { currentPage, totalPages, isFlipping, direction, goNext, goPrev } = usePageFlip()
  const { toggle, markInteracted, hasInteracted } = useAudio()
  const containerRef = useRef<HTMLDivElement>(null)
  const isFoldCover = layoutMode === 'fold-cover'

  const handleNext = () => {
    if (!hasInteracted) markInteracted()
    if (!isFlipping) goNext()
  }

  const handlePrev = () => {
    if (!hasInteracted) markInteracted()
    if (!isFlipping) goPrev()
  }

  useSwipeGesture(containerRef, {
    onSwipeLeft: handleNext,
    onSwipeRight: handlePrev,
    minDistance: isFoldCover ? 60 : 50,
    enabled: true,
  })

  const page = pages[currentPage]

  const variants = {
    enter: (dir: string) => ({
      rotateY: dir === 'forward' ? 90 : -90,
      opacity: 0,
    }),
    center: { rotateY: 0, opacity: 1 },
    exit: (dir: string) => ({
      rotateY: dir === 'forward' ? -90 : 90,
      opacity: 0,
    }),
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden"
      style={{
        backgroundColor: '#0D0B08',
        perspective: '1200px',
      }}
      onClick={() => {
        if (!hasInteracted) markInteracted()
      }}
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentPage}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {page && renderPage(page, true, layoutMode)}
        </motion.div>
      </AnimatePresence>

      {/* Nav buttons */}
      <MobileNav
        onPrev={handlePrev}
        onNext={handleNext}
        canPrev={currentPage > 0}
        canNext={currentPage < totalPages - 1}
        isFlipping={isFlipping}
        visible
        isFoldInner={false}
      />

      {/* Progress */}
      <ProgressIndicator
        current={currentPage}
        total={totalPages}
        visible
        className="bottom-6"
      />

      {/* Audio */}
      <AudioPlayer />
    </div>
  )
}
