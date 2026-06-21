'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MobileNavProps {
  onPrev: () => void
  onNext: () => void
  canPrev: boolean
  canNext: boolean
  isFlipping: boolean
  visible: boolean
  isFoldInner?: boolean
}

export const MobileNav = React.memo(function MobileNav({
  onPrev,
  onNext,
  canPrev,
  canNext,
  isFlipping,
  visible,
  isFoldInner = false,
}: MobileNavProps) {
  const disabled = isFlipping

  const buttonBase = cn(
    'w-12 h-12 flex items-center justify-center rounded-full',
    'bg-[#1A1510]/60 backdrop-blur-sm border border-[#F7F0E3]/10',
    'transition-colors duration-200',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible && !disabled ? 1 : 0 }}
      transition={{ duration: 0.35 }}
      className={cn(
        'fixed bottom-20 left-0 right-0 z-50 flex justify-between px-6 pointer-events-none',
        isFoldInner && 'px-10'
      )}
      style={{ pointerEvents: disabled || !visible ? 'none' : 'auto' }}
    >
      <button
        onClick={onPrev}
        disabled={!canPrev || disabled}
        aria-label="Previous page"
        className={cn(buttonBase, (!canPrev || disabled) && 'opacity-30 cursor-not-allowed')}
      >
        <ChevronLeft className="w-5 h-5 text-[#F7F0E3]" strokeWidth={1.5} />
      </button>

      <button
        onClick={onNext}
        disabled={!canNext || disabled}
        aria-label="Next page"
        className={cn(buttonBase, (!canNext || disabled) && 'opacity-30 cursor-not-allowed')}
      >
        <ChevronRight className="w-5 h-5 text-[#F7F0E3]" strokeWidth={1.5} />
      </button>
    </motion.div>
  )
})
