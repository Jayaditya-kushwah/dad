'use client'

import { useMemo } from 'react'
import { useFoldable } from '@/hooks/useFoldable'
import { useWindowSize } from '@/hooks/useWindowSize'
import type { LayoutMode } from '@/types/book'

const MOBILE_BREAKPOINT = 768

export function useLayoutMode(): LayoutMode {
  const { viewportMode } = useFoldable()
  const { width } = useWindowSize()

  return useMemo<LayoutMode>(() => {
    if (viewportMode === 'cover') return 'fold-cover'
    if (viewportMode === 'inner') return 'fold-inner'
    if (width < MOBILE_BREAKPOINT) return 'mobile'
    return 'desktop'
  }, [viewportMode, width])
}
