'use client'

import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import type { BookPage } from '@/types/book'
import { parseSimpleMarkdown } from '@/lib/utils'

interface LetterPageProps {
  page: BookPage
  isActive: boolean
}

export const LetterPage = React.memo(function LetterPage({ page, isActive }: LetterPageProps) {
  const bodyHtml = useMemo(
    () => (page.letterBody ? parseSimpleMarkdown(page.letterBody) : ''),
    [page.letterBody]
  )

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col"
      style={{
        backgroundColor: page.backgroundColorHex ?? '#F5E6C8',
        color: page.textColorHex ?? '#2C1810',
      }}
    >
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(44,24,16,0.08) 28px)',
        }}
      />

      <div className="relative z-10 flex flex-col h-full px-8 py-10 overflow-y-auto">
        {page.date && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: isActive ? 0.5 : 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] tracking-[0.2em] uppercase mb-8 font-inter"
            style={{ color: page.textColorHex ?? '#2C1810' }}
          >
            {page.date}
          </motion.p>
        )}

        {bodyHtml && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1 font-inter text-[14px] leading-[1.9] tracking-[0.02em] prose-sm"
            style={{ color: page.textColorHex ?? '#2C1810' }}
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />
        )}

        {page.letterSignature && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 pt-6 border-t border-current/20"
          >
            <p
              className="font-dancing text-2xl tracking-[0.03em]"
              style={{ color: page.textColorHex ?? '#2C1810' }}
            >
              {page.letterSignature}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
})
