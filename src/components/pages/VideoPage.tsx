'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import Image from 'next/image'
import type { BookPage } from '@/types/book'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false }) as any

interface VideoPageProps {
  page: BookPage
  isActive: boolean
}

export const VideoPage = React.memo(function VideoPage({ page, isActive }: VideoPageProps) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0D0B08] flex items-center justify-center">
      {/* Poster image */}
      {!playing && page.videoPoster && (
        <div className="absolute inset-0">
          <Image
            src={page.videoPoster}
            alt={page.title ?? 'Video memory'}
            fill
            sizes="100vw"
            className="object-cover opacity-60"
          />
        </div>
      )}

      {/* Video player */}
      <div className={playing ? 'absolute inset-0 z-10' : 'hidden'}>
        <ReactPlayer
          url={page.videoUrl}
          playing={playing}
          controls={false}
          width="100%"
          height="100%"
          style={{ position: 'absolute', inset: 0 }}

        />
      </div>

      {/* Dark overlay when not playing */}
      {!playing && (
        <div
          className="absolute inset-0 z-10"
          style={{ background: 'rgba(13,11,8,0.5)' }}
        />
      )}

      {/* Play button */}
      {!playing && (
        <motion.button
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.85 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          onClick={() => setPlaying(true)}
          aria-label="Play video"
          className="relative z-20 w-16 h-16 rounded-full bg-[#F7F0E3]/10 backdrop-blur-sm border border-[#F7F0E3]/20 flex items-center justify-center hover:bg-[#F7F0E3]/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <Play className="w-6 h-6 text-[#F7F0E3] ml-1" strokeWidth={1.5} />
        </motion.button>
      )}

      {/* Meta overlay when not playing */}
      {!playing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="absolute bottom-6 left-6 right-6 z-20"
        >
          {page.title && (
            <h2 className="font-playfair font-light text-xl text-[#F7F0E3] tracking-[0.05em] mb-1">
              {page.title}
            </h2>
          )}
          {page.caption && (
            <p className="text-[12px] tracking-[0.05em] text-[#F7F0E3]/60 font-inter">
              {page.caption}
            </p>
          )}
        </motion.div>
      )}
    </div>
  )
})
