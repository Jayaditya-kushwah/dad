import pagesData from '@/data/pages.json'
import musicData from '@/data/music.json'
import type { BookPage, MusicTrack } from '@/types/book'

export const pages: BookPage[] = pagesData as BookPage[]
export const tracks: MusicTrack[] = musicData as MusicTrack[]

export function getPage(id: string): BookPage | undefined {
  return pages.find((p) => p.id === id)
}

export function getPageByIndex(index: number): BookPage | undefined {
  return pages[index]
}

export function getTrack(id: string): MusicTrack | undefined {
  return tracks.find((t) => t.id === id)
}

export function getTrackByIndex(index: number): MusicTrack | undefined {
  return tracks[index]
}

export function getTotalPages(): number {
  return pages.length
}

export function getImageSrcs(): string[] {
  return pages
    .filter((p) => p.imageSrc)
    .map((p) => p.imageSrc as string)
}

/**
 * Preload all page images by sending HEAD requests to warm the Next.js image cache.
 * Returns a promise that resolves when all images have been checked (or failed).
 */
export async function preloadImages(): Promise<void> {
  const srcs = getImageSrcs()
  await Promise.allSettled(
    srcs.map((src) =>
      fetch(src, { method: 'HEAD' }).catch(() => {
        // Image not found — skip gracefully
      })
    )
  )
}
