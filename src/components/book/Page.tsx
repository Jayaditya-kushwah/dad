'use client'

import React, { useRef, useMemo, forwardRef, useImperativeHandle } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import type { BookPage } from '@/types/book'
import { valueNoise } from '@/lib/utils'

interface PageProps {
  page: BookPage
  pageIndex: number
  isLeft?: boolean
  children: React.ReactNode
}

export interface PageHandle {
  flipForward: (onComplete?: () => void) => void
  flipBackward: (onComplete?: () => void) => void
  resetPosition: () => void
}

const PAGE_WIDTH = 2
const PAGE_HEIGHT = 2.8
const SEGMENTS = 20

export const Page = forwardRef<PageHandle, PageProps>(function Page(
  { page, isLeft = false, children },
  ref
) {
  const meshRef = useRef<THREE.Mesh>(null)
  const backMeshRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)
  const curveAmountRef = useRef({ value: 0 })

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(PAGE_WIDTH, PAGE_HEIGHT, SEGMENTS, 1)
    return geo
  }, [])

  const backGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(PAGE_WIDTH, PAGE_HEIGHT, SEGMENTS, 1)
    return geo
  }, [])

  const frontMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(page.backgroundColorHex ?? '#F7F0E3'),
        side: THREE.FrontSide,
        roughness: 0.8,
        metalness: 0,
      }),
    [page.backgroundColorHex]
  )

  const backMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#E8D5B0'),
        side: THREE.BackSide,
        roughness: 0.9,
        metalness: 0,
      }),
    []
  )

  // Pivot group is at the LEFT edge (spine position) of the page
  // Page is offset so its left edge aligns with the pivot
  const pageOffsetX = PAGE_WIDTH / 2

  useImperativeHandle(ref, () => ({
    flipForward(onComplete) {
      if (!groupRef.current) return
      const tl = gsap.timeline()

      // 0.2s intent: slight lift
      tl.to(groupRef.current.position, {
        y: 0.05,
        duration: 0.2,
        ease: 'power1.out',
      })

      // Main flip: 0 -> -PI
      tl.to(
        groupRef.current.rotation,
        {
          y: -Math.PI,
          duration: 0.9,
          ease: 'power2.inOut',
        },
        '<0.1'
      )

      // Curve animation
      tl.to(
        curveAmountRef.current,
        {
          value: 0.3,
          duration: 0.45,
          ease: 'power1.in',
        },
        '<'
      )
      tl.to(
        curveAmountRef.current,
        {
          value: 0,
          duration: 0.45,
          ease: 'power1.out',
        },
        '>'
      )

      // Settle back down
      tl.to(
        groupRef.current.position,
        {
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
          onComplete,
        },
        '>-0.2'
      )
    },

    flipBackward(onComplete) {
      if (!groupRef.current) return
      // Reset to -PI first (landed state), then flip back to 0
      groupRef.current.rotation.y = -Math.PI

      const tl = gsap.timeline()

      tl.to(groupRef.current.position, {
        y: 0.05,
        duration: 0.2,
        ease: 'power1.out',
      })

      tl.to(
        groupRef.current.rotation,
        {
          y: 0,
          duration: 0.9,
          ease: 'power2.inOut',
        },
        '<0.1'
      )

      tl.to(
        curveAmountRef.current,
        {
          value: 0.3,
          duration: 0.45,
          ease: 'power1.in',
        },
        '<'
      )
      tl.to(
        curveAmountRef.current,
        {
          value: 0,
          duration: 0.45,
          ease: 'power1.out',
        },
        '>'
      )

      tl.to(
        groupRef.current.position,
        {
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
          onComplete,
        },
        '>-0.2'
      )
    },

    resetPosition() {
      if (!groupRef.current) return
      groupRef.current.rotation.y = 0
      groupRef.current.position.y = 0
      curveAmountRef.current.value = 0
    },
  }))

  useFrame((_, delta) => {
    if (!meshRef.current || !backMeshRef.current) return

    const curve = curveAmountRef.current.value

    // Apply vertex curve to front mesh
    const pos = meshRef.current.geometry.attributes.position as THREE.BufferAttribute
    const posBack = backMeshRef.current.geometry.attributes.position as THREE.BufferAttribute
    const count = pos.count

    for (let i = 0; i < count; i++) {
      const x = pos.getX(i)
      // Normalize x from [-PAGE_WIDTH/2, PAGE_WIDTH/2] to [0, 1]
      const u = (x + PAGE_WIDTH / 2) / PAGE_WIDTH
      const zOffset = Math.sin(u * Math.PI) * curve * 0.4

      pos.setZ(i, zOffset)
      posBack.setZ(i, -zOffset)
    }

    pos.needsUpdate = true
    posBack.needsUpdate = true
    meshRef.current.geometry.computeVertexNormals()
    backMeshRef.current.geometry.computeVertexNormals()

    // Subtle idle rustle
    if (Math.abs(curve) < 0.01) {
      const t = Date.now() / 1000
      const noise = valueNoise(t * 0.5)
      if (meshRef.current.parent) {
        // Only apply rustle to front-facing page
      }
      void delta
      void noise
    }
  })

  const pivotX = isLeft ? PAGE_WIDTH / 2 : -PAGE_WIDTH / 2

  return (
    <group ref={groupRef} position={[isLeft ? -PAGE_WIDTH / 2 : PAGE_WIDTH / 2, 0, 0]}>
      {/* Pivot group — rotation happens around spine */}
      <group position={[pivotX * -1, 0, 0]}>
        {/* Front face */}
        <mesh
          ref={meshRef}
          geometry={geometry}
          material={frontMaterial}
          position={[pageOffsetX * (isLeft ? -1 : 1), 0, 0.001]}
          castShadow
          receiveShadow
        >
          {/* HTML content overlay */}
          <Html
            transform
            occlude={false}
            position={[0, 0, 0.002]}
            style={{
              width: `${PAGE_WIDTH * 100}px`,
              height: `${PAGE_HEIGHT * 100}px`,
              pointerEvents: 'auto',
              overflow: 'hidden',
            }}
            scale={0.01}
          >
            <div
              style={{
                width: `${PAGE_WIDTH * 100}px`,
                height: `${PAGE_HEIGHT * 100}px`,
                overflow: 'hidden',
                borderRadius: '2px',
              }}
            >
              {children}
            </div>
          </Html>
        </mesh>

        {/* Back face */}
        <mesh
          ref={backMeshRef}
          geometry={backGeometry}
          material={backMaterial}
          position={[pageOffsetX * (isLeft ? -1 : 1), 0, -0.001]}
          receiveShadow
        />
      </group>
    </group>
  )
})
