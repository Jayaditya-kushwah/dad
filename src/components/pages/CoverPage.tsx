'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { BookPage } from '@/types/book'
import { cn } from '@/lib/utils'

interface CoverPageProps {
  page: BookPage
  isActive: boolean
}

export const CoverPage = React.memo(function CoverPage({ page, isActive }: CoverPageProps) {
  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center">
      {/* Background image */}
      {page.imageSrc && (
        <Image
          src={page.imageSrc}
          alt={page.imageAlt ?? ''}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      )}

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(13,11,8,0.6) 0%, rgba(13,11,8,0.3) 40%, rgba(13,11,8,0.7) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-20 text-center px-8 flex flex-col items-center gap-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          className={cn(
            'font-playfair font-light text-[#F7F0E3]',
            'text-[clamp(2.5rem,6vw,5rem)] tracking-[0.08em] leading-tight'
          )}
        >
          {page.title}
        </motion.h1>

        {page.subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: isActive ? 0.6 : 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.7 }}
            className="text-[13px] tracking-[0.2em] uppercase text-[#F7F0E3] font-inter"
          >
            {page.subtitle}
          </motion.p>
        )}

        {page.date && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: isActive ? 0.4 : 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 1 }}
            className="text-[12px] tracking-[0.25em] uppercase text-[#F7F0E3]/50 font-inter"
          >
            {page.date}
          </motion.p>
        )}
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 0.4 : 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-[#F7F0E3] font-inter">
          Scroll or swipe
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-[#F7F0E3]/40 to-transparent"
        />
      </motion.div>
    </div>
  )
})
