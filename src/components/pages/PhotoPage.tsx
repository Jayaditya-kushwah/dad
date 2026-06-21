'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { BookPage } from '@/types/book'

interface PhotoPageProps {
  page: BookPage
  isActive: boolean
}

export const PhotoPage = React.memo(function PhotoPage({ page, isActive }: PhotoPageProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Photo */}
      {page.imageSrc && (
        <Image
          src={page.imageSrc}
          alt={page.imageAlt ?? ''}
          fill
          sizes="100vw"
          className="object-cover"
        />
      )}

      {/* Warm vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(13,11,8,0.6) 100%)',
        }}
      />

      {/* Date badge */}
      {page.date && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : -8 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute top-4 right-4 z-10 bg-[#0D0B08]/70 backdrop-blur-sm border border-[#F7F0E3]/10 rounded-sm px-3 py-1"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#F7F0E3]/70 font-inter">
            {page.date}
          </span>
        </motion.div>
      )}

      {/* Caption */}
      {page.caption && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 12 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="absolute bottom-0 left-0 right-0 z-10 bg-[#F7F0E3]/10 backdrop-blur-md rounded-b-lg px-6 py-4"
        >
          {page.title && (
            <h2 className="font-playfair font-light text-lg text-[#F7F0E3] tracking-[0.05em] mb-1">
              {page.title}
            </h2>
          )}
          <p className="text-[12px] leading-relaxed tracking-[0.05em] text-[#F7F0E3]/70 font-inter">
            {page.caption}
          </p>
        </motion.div>
      )}
    </div>
  )
})
