'use client'

import React from 'react'
import { motion, type Variants } from 'framer-motion'
import type { BookPage } from '@/types/book'
import { cn } from '@/lib/utils'

interface TimelinePageProps {
  page: BookPage
  isActive: boolean
  layoutMode?: string
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

export const TimelinePage = React.memo(function TimelinePage({
  page,
  isActive,
  layoutMode = 'desktop',
}: TimelinePageProps) {
  const events = page.events ?? []
  const isMobile = layoutMode === 'mobile' || layoutMode === 'fold-cover'

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{ backgroundColor: page.backgroundColorHex ?? '#0F0D0A' }}
    >
      <div className="relative z-10 flex flex-col h-full px-8 py-10">
        {page.title && (
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 12 }}
            transition={{ duration: 0.8 }}
            className="font-playfair font-light text-[clamp(1.8rem,4vw,3rem)] tracking-[0.06em] text-[#F7F0E3] mb-2"
          >
            {page.title}
          </motion.h2>
        )}

        {page.subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: isActive ? 0.5 : 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[11px] tracking-[0.2em] uppercase text-[#F7F0E3]/50 mb-10 font-inter"
          >
            {page.subtitle}
          </motion.p>
        )}

        {/* Events list */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          className={cn(
            'flex-1 overflow-auto',
            isMobile ? 'flex flex-col gap-6' : 'flex flex-row gap-8 overflow-x-auto pb-4'
          )}
        >
          {events.map((event) => (
            <motion.div
              key={event.year}
              variants={itemVariants}
              className={cn(
                'flex-shrink-0',
                isMobile ? 'flex gap-4 items-start' : 'flex flex-col gap-2 min-w-[140px] max-w-[180px]'
              )}
            >
              {/* Year badge */}
              <div className="bg-amber-400 text-[#0D0B08] text-[11px] font-medium tracking-[0.1em] px-3 py-1 rounded-sm w-fit font-inter">
                {event.year}
              </div>

              <div>
                <p className="font-playfair font-light text-[#F7F0E3] text-base tracking-[0.03em] mt-1">
                  {event.label}
                </p>
                {event.description && (
                  <p className="text-[11px] leading-relaxed text-[#F7F0E3]/50 mt-1 font-inter tracking-[0.03em]">
                    {event.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
})
