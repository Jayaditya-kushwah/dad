'use client'

import { useContext } from 'react'
import { AudioContext } from '@/providers/AudioProvider'
import type { AudioState, AudioActions } from '@/types/book'

export function useAudio(): AudioState & AudioActions {
  const ctx = useContext(AudioContext)
  if (!ctx) throw new Error('useAudio must be used within AudioProvider')
  return ctx
}
