'use client'

import { useEffect } from 'react'

interface UseKeyboardNavOptions {
  onNext: () => void
  onPrev: () => void
  onPlayPause: () => void
  enabled: boolean
}

export function useKeyboardNav({
  onNext,
  onPrev,
  onPlayPause,
  enabled,
}: UseKeyboardNavOptions): void {
  useEffect(() => {
    if (!enabled) return

    function handleKeyDown(e: KeyboardEvent) {
      // Don't intercept if user is typing in an input
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault()
          onNext()
          break
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault()
          onPrev()
          break
        case ' ':
          e.preventDefault()
          onPlayPause()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [enabled, onNext, onPrev, onPlayPause])
}
