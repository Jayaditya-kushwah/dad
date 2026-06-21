'use client'

import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import type { BookPage } from '@/types/book'
import { cn } from '@/lib/utils'

type LucideIconName = keyof typeof LucideIcons

interface MilestonePageProps {
  page: BookPage
  isActive: boolean
}

export const MilestonePage = React.memo(function MilestonePage({
  page,
  isActive,
}: MilestonePageProps) {
  const IconComponent = useMemo(() => {
    if (!page.icon) return null
    const name = page.icon as LucideIconName
    const Comp = LucideIcons[name] as React.FC<React.SVGProps<SVGSVGElement>> | undefined
    return Comp ?? null
  }, [page.icon])

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: page.backgroundColorHex ?? '#0D0C0A' }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(251,191,36,0.06) 0%, transparent 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.85 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center text-center px-8 max-w-[360px]"
      >
        {/* Icon */}
        {IconComponent && (
          <div className="mb-8">
            <IconComponent
              className={cn('w-10 h-10', 'text-amber-400')}
              strokeWidth={1}
            />
          </div>
        )}

        {/* Title */}
        {page.title && (
          <h2
            className="font-playfair font-light text-[clamp(1.8rem,4vw,2.8rem)] tracking-[0.06em] leading-tight mb-3"
            style={{ color: page.textColorHex ?? '#F7F0E3' }}
          >
            {page.title}
          </h2>
        )}

        {/* Subtitle */}
        {page.subtitle && (
          <p
            className="text-[11px] tracking-[0.25em] uppercase mb-4 font-inter"
            style={{ color: (page.textColorHex ?? '#F7F0E3') + '80' }}
          >
            {page.subtitle}
          </p>
        )}

        {/* Divider */}
        <div className="w-16 h-px bg-amber-400/40 my-4" />

        {/* Date */}
        {page.date && (
          <p
            className="text-[11px] tracking-[0.2em] uppercase mb-6 font-inter"
            style={{ color: (page.textColorHex ?? '#F7F0E3') + '60' }}
          >
            {page.date}
          </p>
        )}

        {/* Description */}
        {page.description && (
          <p
            className="text-[13px] leading-[1.9] tracking-[0.03em] font-inter"
            style={{ color: (page.textColorHex ?? '#F7F0E3') + 'AA' }}
          >
            {page.description}
          </p>
        )}
      </motion.div>
    </div>
  )
})
