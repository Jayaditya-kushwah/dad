'use client'

import React, { Suspense, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { Book } from '@/components/book/Book'
import { BookControls } from '@/components/book/BookControls'
import { ProgressIndicator } from '@/components/ui/ProgressIndicator'
import { AudioPlayer } from '@/components/ui/AudioPlayer'
import { usePageFlip } from '@/hooks/usePageFlip'
import { useLayoutMode } from '@/hooks/useLayoutMode'
import { useFoldable } from '@/hooks/useFoldable'
import { cn } from '@/lib/utils'

function PostProcessing({ isDesktop }: { isDesktop: boolean }) {
  if (!isDesktop) return null
  return (
    <EffectComposer>
      <Bloom luminanceThreshold={0.6} intensity={0.4} />
      <Vignette offset={0.3} darkness={0.7} />
    </EffectComposer>
  )
}

/**
 * Film grain overlay rendered on a fixed canvas using requestAnimationFrame.
 */
function FilmGrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    function resize() {
      if (!canvas) return
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)

    function draw() {
      if (!canvas || !ctx) return
      const w = canvas.width
      const h = canvas.height
      const imageData = ctx.createImageData(w, h)
      const data = imageData.data

      for (let i = 0; i < data.length; i += 4) {
        const v = Math.floor(Math.random() * 255)
        data[i] = v
        data[i + 1] = v
        data[i + 2] = v
        data[i + 3] = Math.floor(Math.random() * 18 + 5) // 5–23 alpha → ~0.02–0.09 opacity
      }

      ctx.putImageData(imageData, 0, 0)
      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{ mixBlendMode: 'overlay', opacity: 0.05 }}
      aria-hidden
    />
  )
}

/**
 * Hinge shadow for Z Fold inner screen.
 */
function HingeShadow() {
  return (
    <div
      className="fixed inset-y-0 pointer-events-none z-40"
      style={{
        left: 'calc(50vw - 2px)',
        width: '4px',
        background:
          'radial-gradient(ellipse 3px 100% at center, rgba(5,3,1,0.9) 0%, rgba(5,3,1,0.5) 60%, transparent 100%)',
      }}
      aria-hidden
    />
  )
}

export default function BookScene() {
  const layoutMode = useLayoutMode()
  const { isUnfolded } = useFoldable()
  const { currentPage, totalPages } = usePageFlip()
  const containerRef = useRef<HTMLDivElement>(null)

  const isDesktop = layoutMode === 'desktop'
  const isFoldInner = layoutMode === 'fold-inner'

  const bgColor = '#0D0B08'

  return (
    <div
      ref={containerRef}
      className={cn('relative w-full h-full', 'overflow-hidden')}
      style={{ background: bgColor }}
    >
      {/* Three.js Canvas */}
      <Canvas
        shadows
        dpr={[1, isDesktop ? 2 : 1.5]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: 3, // ACESFilmicToneMapping
          toneMappingExposure: 0.9,
        }}
        camera={{ position: [0, 1.5, 4], fov: 55 }}
        style={{ position: 'absolute', inset: 0 }}
        onClick={(e) => {
          // Mouse-click navigation: left half = prev, right half = next
          const half = window.innerWidth / 2
          if (e.clientX < half) {
            // Will be handled by BookControls
          }
        }}
      >
        <color attach="background" args={['#0D0B08']} />

        <Suspense fallback={null}>
          <Book layoutMode={isFoldInner ? 'fold-inner' : 'desktop'} />
        </Suspense>

        <PostProcessing isDesktop={isDesktop} />
      </Canvas>

      {/* Hinge shadow for fold inner */}
      {isUnfolded && <HingeShadow />}

      {/* Film grain overlay */}
      <FilmGrain />

      {/* Navigation controls */}
      <BookControls layoutMode={layoutMode} containerRef={containerRef} />

      {/* Progress dots */}
      <ProgressIndicator
        current={currentPage}
        total={totalPages}
        visible
        className="bottom-6"
      />

      {/* Audio player */}
      <AudioPlayer />
    </div>
  )
}
