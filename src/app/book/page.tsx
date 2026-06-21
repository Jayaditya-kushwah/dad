'use client'

import React, { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { useLayoutMode } from '@/hooks/useLayoutMode'
import { LoadingScreen } from '@/components/ui/LoadingScreen'
import { MobileBookView } from '@/components/book/MobileBookView'

const BookScene = dynamic(
  () => import('@/components/book/BookScene'),
  {
    ssr: false,
    loading: () => <LoadingScreen onComplete={() => {}} />,
  }
)

export default function BookPage() {
  const layoutMode = useLayoutMode()

  const isWebGL = layoutMode === 'desktop' || layoutMode === 'fold-inner'

  return (
    <main className="fixed inset-0 w-full h-full bg-[#0D0B08]">
      <Suspense fallback={<LoadingScreen onComplete={() => {}} />}>
        {isWebGL ? (
          <BookScene />
        ) : (
          <MobileBookView layoutMode={layoutMode} />
        )}
      </Suspense>
    </main>
  )
}
