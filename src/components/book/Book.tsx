'use client'

import React, {
  Suspense,
  useRef,
  useMemo,
  useEffect,
  useCallback,
} from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { pages } from '@/lib/content'
import { Page, type PageHandle } from '@/components/book/Page'
import { usePageFlip } from '@/hooks/usePageFlip'
import { CoverPage } from '@/components/pages/CoverPage'
import { PhotoPage } from '@/components/pages/PhotoPage'
import { VideoPage } from '@/components/pages/VideoPage'
import { LetterPage } from '@/components/pages/LetterPage'
import { TimelinePage } from '@/components/pages/TimelinePage'
import { MilestonePage } from '@/components/pages/MilestonePage'
import { valueNoise } from '@/lib/utils'
import type { BookPage } from '@/types/book'

// ─── Dust particles ──────────────────────────────────────────────────────────

function DustParticles() {
  const count = 40
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 6
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4
      arr[i * 3 + 2] = (Math.random() - 0.5) * 2
    }
    return arr
  }, [])

  useFrame(() => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i)
      y += 0.0006 + Math.random() * 0.0003
      if (y > 2.5) y = -2.5
      pos.setY(i, y)
    }
    pos.needsUpdate = true
  })

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        size={0.008}
        color="#F7F0E3"
        opacity={0.2}
        transparent
        depthWrite={false}
        sizeAttenuation
      />
    </Points>
  )
}

// ─── Candlelight directional light ───────────────────────────────────────────

function CandleLight() {
  const lightRef = useRef<THREE.DirectionalLight>(null)
  const t = useRef(0)

  useFrame((_, delta) => {
    if (!lightRef.current) return
    t.current += delta * 0.5
    const flicker = valueNoise(t.current) * 0.2 - 0.1
    lightRef.current.intensity = 1.2 + flicker
  })

  return (
    <directionalLight
      ref={lightRef}
      position={[2, 3, 2]}
      intensity={1.2}
      color="#FFE8C0"
      castShadow
      shadow-mapSize={[1024, 1024]}
    />
  )
}

// ─── Floating camera animation ────────────────────────────────────────────────

function FloatingCamera({
  fov,
  position,
}: {
  fov: number
  position: [number, number, number]
}) {
  const { camera } = useThree()
  const targetRef = useRef({ ...camera.position })
  const idleRef = useRef<gsap.core.Tween | null>(null)

  useEffect(() => {
    camera.position.set(...position)
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov
      camera.updateProjectionMatrix()
    }
  }, [camera, fov, position])

  useEffect(() => {
    // Floating idle animation
    const obj = { x: position[0], y: position[1] }

    idleRef.current = gsap.to(obj, {
      x: position[0] + 0.02,
      y: position[1] + 0.05,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      onUpdate: () => {
        camera.position.x = obj.x
        camera.position.y = obj.y
      },
    })

    return () => {
      idleRef.current?.kill()
    }
  }, [camera, position])

  return null
}

// ─── Page content renderer ────────────────────────────────────────────────────

function renderPageContent(page: BookPage, isActive: boolean): React.ReactNode {
  switch (page.type) {
    case 'cover':
      return <CoverPage page={page} isActive={isActive} />
    case 'photo':
      return <PhotoPage page={page} isActive={isActive} />
    case 'video':
      return <VideoPage page={page} isActive={isActive} />
    case 'letter':
      return <LetterPage page={page} isActive={isActive} />
    case 'timeline':
      return <TimelinePage page={page} isActive={isActive} />
    case 'milestone':
      return <MilestonePage page={page} isActive={isActive} />
    default:
      return null
  }
}

// ─── Main Book component ──────────────────────────────────────────────────────

interface BookProps {
  layoutMode: 'fold-inner' | 'desktop'
  onCanvasClick?: (e: React.MouseEvent) => void
}

export function Book({ layoutMode, onCanvasClick }: BookProps) {
  const { currentPage, direction, setIsFlipping } = usePageFlip()
  const flipPageRef = useRef<PageHandle>(null)
  const prevPageRef = useRef(currentPage)

  const cameraConfig = useMemo(() => {
    if (layoutMode === 'fold-inner') {
      return { fov: 65, position: [0, 1.2, 3.5] as [number, number, number] }
    }
    return { fov: 55, position: [0, 1.5, 4] as [number, number, number] }
  }, [layoutMode])

  // Trigger flip animation when currentPage changes
  useEffect(() => {
    if (currentPage === prevPageRef.current) return
    if (!flipPageRef.current) return

    setIsFlipping(true)

    const onComplete = () => {
      setIsFlipping(false)
      prevPageRef.current = currentPage
    }

    if (direction === 'forward') {
      flipPageRef.current.flipForward(onComplete)
    } else {
      flipPageRef.current.flipBackward(onComplete)
    }
  }, [currentPage, direction, setIsFlipping])

  const leftPage = pages[currentPage]
  const rightPage = pages[currentPage + 1]

  return (
    <>
      <FloatingCamera fov={cameraConfig.fov} position={cameraConfig.position} />

      {/* Lighting */}
      <ambientLight intensity={0.4} color="#C8A870" />
      <CandleLight />

      {/* Environment */}
      <Suspense fallback={null}>
        <Environment preset="sunset" />
      </Suspense>

      {/* Dust particles */}
      <DustParticles />

      {/* Book pages */}
      <group position={[0, 0, 0]}>
        {/* Left page (current) */}
        {leftPage && (
          <Page
            ref={flipPageRef}
            page={leftPage}
            pageIndex={currentPage}
            isLeft
          >
            {renderPageContent(leftPage, true)}
          </Page>
        )}

        {/* Right page (next) */}
        {rightPage && (
          <Page
            page={rightPage}
            pageIndex={currentPage + 1}
            isLeft={false}
          >
            {renderPageContent(rightPage, false)}
          </Page>
        )}

        {/* Book spine shadow */}
        <mesh position={[0, 0, -0.01]} receiveShadow>
          <planeGeometry args={[0.04, 2.8]} />
          <meshStandardMaterial color="#0A0703" roughness={1} />
        </mesh>
      </group>

      {/* Floor plane for shadow catching */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <shadowMaterial opacity={0.3} color="#3D1F00" />
      </mesh>
    </>
  )
}
