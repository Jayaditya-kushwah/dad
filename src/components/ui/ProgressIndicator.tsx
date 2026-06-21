'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProgressIndicatorProps {
  current: number
  total: number
  visible: boolean
  className?: string
}

export const ProgressIndicator = React.memo(function ProgressIndicator({
  current,
  total,
  visible,
  className,
}: ProgressIndicatorProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 pointer-events-none',
        className
      )}
    >
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            width: i === current ? 20 : 4,
            opacity: i === current ? 1 : i < current ? 0.5 : 0.2,
            backgroundColor: i === current ? '#FBBF24' : '#F7F0E3',
          }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="h-[3px] rounded-full"
        />
      ))}
    </motion.div>
  )
})
