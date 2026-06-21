'use client'

import { useState, useEffect } from 'react'
import type { FoldableState, ViewportMode } from '@/types/book'

const FOLD_INNER_MIN_WIDTH = 600
const FOLD_COVER_MAX_WIDTH = 450
const FOLD_COVER_MIN_RATIO = 1.8 // height/width ratio for tall cover screen

function detectFoldState(): FoldableState {
  if (typeof window === 'undefined') {
    return { isFolded: false, isUnfolded: false, hingeX: 0, viewportMode: 'standard' }
  }

  const vv = window.visualViewport
  const w = vv?.width ?? window.innerWidth
  const h = vv?.height ?? window.innerHeight
  const ratio = h / w

  // Check CSS fold environment variables via computed style trick
  const root = document.documentElement
  const foldLeft = parseFloat(
    getComputedStyle(root).getPropertyValue('env(fold-left, -1px)') || '-1'
  )

  // Heuristic: Z Fold 3 cover screen ~412w with ratio ~2.2, inner ~717w
  const looksLikeFoldable =
    (w <= FOLD_COVER_MAX_WIDTH && ratio >= FOLD_COVER_MIN_RATIO) ||
    (w >= FOLD_INNER_MIN_WIDTH && w <= 800 && ratio < 1.5)

  const isSpanning =
    foldLeft > 0 ||
    window.matchMedia('(screen-spanning: single-fold-vertical)').matches ||
    window.matchMedia('(horizontal-viewport-segments: 2)').matches

  let viewportMode: ViewportMode = 'standard'
  let isFolded = false
  let isUnfolded = false

  if (looksLikeFoldable || isSpanning) {
    if (w <= FOLD_COVER_MAX_WIDTH) {
      viewportMode = 'cover'
      isFolded = true
    } else {
      viewportMode = 'inner'
      isUnfolded = true
    }
  }

  const hingeX = isUnfolded ? w / 2 : 0

  return { isFolded, isUnfolded, hingeX, viewportMode }
}

export function useFoldable(): FoldableState {
  const [state, setState] = useState<FoldableState>({
    isFolded: false,
    isUnfolded: false,
    hingeX: 0,
    viewportMode: 'standard',
  })

  useEffect(() => {
    function update() {
      setState(detectFoldState())
    }

    update()

    window.addEventListener('resize', update)
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', update)
    }

    const mq = window.matchMedia('(screen-spanning: single-fold-vertical)')
    if (mq.addEventListener) {
      mq.addEventListener('change', update)
    }

    const mq2 = window.matchMedia('(horizontal-viewport-segments: 2)')
    if (mq2.addEventListener) {
      mq2.addEventListener('change', update)
    }

    return () => {
      window.removeEventListener('resize', update)
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', update)
      }
      if (mq.removeEventListener) mq.removeEventListener('change', update)
      if (mq2.removeEventListener) mq2.removeEventListener('change', update)
    }
  }, [])

  return state
}
