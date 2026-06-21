'use client'

import { useEffect, useRef } from 'react'

interface UseSwipeGestureOptions {
  onSwipeLeft: () => void
  onSwipeRight: () => void
  minDistance?: number
  enabled?: boolean
}

export function useSwipeGesture(
  ref: React.RefObject<HTMLElement | null>,
  { onSwipeLeft, onSwipeRight, minDistance = 50, enabled = true }: UseSwipeGestureOptions
): void {
  const startXRef = useRef<number>(0)
  const startYRef = useRef<number>(0)
  const isDraggingRef = useRef<boolean>(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return

    function getX(e: TouchEvent | PointerEvent): number {
      if (window.TouchEvent && e instanceof TouchEvent) {
        return e.touches[0]?.clientX ?? 0
      }
      return (e as PointerEvent).clientX
    }

    function getY(e: TouchEvent | PointerEvent): number {
      if (window.TouchEvent && e instanceof TouchEvent) {
        return e.touches[0]?.clientY ?? 0
      }
      return (e as PointerEvent).clientY
    }

    function onStart(e: TouchEvent | PointerEvent) {
      startXRef.current = getX(e)
      startYRef.current = getY(e)
      isDraggingRef.current = true
    }

    function onEnd(e: TouchEvent | PointerEvent) {
      if (!isDraggingRef.current) return
      isDraggingRef.current = false

      const endX = getX(e)
      const endY = getY(e)
      const dx = endX - startXRef.current
      const dy = endY - startYRef.current

      // Only register as horizontal swipe if x movement dominates
      if (Math.abs(dx) < minDistance || Math.abs(dx) < Math.abs(dy)) return

      if (dx < 0) {
        onSwipeLeft()
      } else {
        onSwipeRight()
      }
    }

    // Touch events
    el.addEventListener('touchstart', onStart as EventListener, { passive: true })
    el.addEventListener('touchend', onEnd as EventListener, { passive: true })

    // Pointer events (S Pen + mouse)
    el.addEventListener('pointerdown', onStart as EventListener)
    el.addEventListener('pointerup', onEnd as EventListener)

    return () => {
      el.removeEventListener('touchstart', onStart as EventListener)
      el.removeEventListener('touchend', onEnd as EventListener)
      el.removeEventListener('pointerdown', onStart as EventListener)
      el.removeEventListener('pointerup', onEnd as EventListener)
    }
  }, [ref, enabled, minDistance, onSwipeLeft, onSwipeRight])
}
