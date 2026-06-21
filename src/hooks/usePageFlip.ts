'use client'

import { useContext } from 'react'
import { BookContext } from '@/providers/BookProvider'
import type { BookState, BookActions } from '@/types/book'

export function usePageFlip(): BookState & BookActions {
  const ctx = useContext(BookContext)
  if (!ctx) throw new Error('usePageFlip must be used within BookProvider')
  return ctx
}
