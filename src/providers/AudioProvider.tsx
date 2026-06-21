'use client'

import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { Howl, Howler } from 'howler'
import { tracks } from '@/lib/content'
import type { AudioState, AudioActions, MusicTrack } from '@/types/book'

interface AudioContextValue extends AudioState, AudioActions {}

export const AudioContext = createContext<AudioContextValue | null>(null)

const CROSSFADE_DURATION = 1500 // ms

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const howlsRef = useRef<Map<string, Howl>>(new Map())
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrackId, setCurrentTrackId] = useState<string | null>(null)
  const [volume, setVolumeState] = useState(0.7)
  const [hasInteracted, setHasInteracted] = useState(false)

  // Build howl instances lazily
  function getHowl(track: MusicTrack): Howl {
    const existing = howlsRef.current.get(track.id)
    if (existing) return existing

    const howl = new Howl({
      src: [track.src],
      loop: track.loop,
      volume: 0,
      html5: true,
      preload: true,
    })
    howlsRef.current.set(track.id, howl)
    return howl
  }

  const markInteracted = useCallback(() => {
    setHasInteracted(true)
  }, [])

  const play = useCallback(
    (trackId?: string) => {
      const id = trackId ?? tracks[0]?.id
      if (!id) return

      const track = tracks.find((t) => t.id === id)
      if (!track) return

      const howl = getHowl(track)

      // Stop current if different track
      if (currentTrackId && currentTrackId !== id) {
        const old = howlsRef.current.get(currentTrackId)
        old?.stop()
      }

      howl.volume(volume)
      if (!howl.playing()) howl.play()
      setCurrentTrackId(id)
      setIsPlaying(true)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentTrackId, volume]
  )

  const pause = useCallback(() => {
    if (!currentTrackId) return
    howlsRef.current.get(currentTrackId)?.pause()
    setIsPlaying(false)
  }, [currentTrackId])

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause()
    } else {
      play(currentTrackId ?? undefined)
    }
  }, [isPlaying, pause, play, currentTrackId])

  const setVolume = useCallback(
    (v: number) => {
      setVolumeState(v)
      Howler.volume(v)
      if (currentTrackId) {
        howlsRef.current.get(currentTrackId)?.volume(v)
      }
    },
    [currentTrackId]
  )

  const crossfadeTo = useCallback(
    (trackId: string) => {
      if (trackId === currentTrackId) return

      const track = tracks.find((t) => t.id === trackId)
      if (!track) return

      const newHowl = getHowl(track)

      // Fade out old track
      if (currentTrackId) {
        const old = howlsRef.current.get(currentTrackId)
        if (old && old.playing()) {
          old.fade(volume, 0, CROSSFADE_DURATION)
          setTimeout(() => old.stop(), CROSSFADE_DURATION)
        }
      }

      // Fade in new track
      newHowl.volume(0)
      if (!newHowl.playing()) newHowl.play()
      newHowl.fade(0, volume, CROSSFADE_DURATION)

      setCurrentTrackId(trackId)
      setIsPlaying(true)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentTrackId, volume]
  )

  const value = useMemo<AudioContextValue>(
    () => ({
      isPlaying,
      currentTrackId,
      volume,
      hasInteracted,
      play,
      pause,
      toggle,
      setVolume,
      crossfadeTo,
      markInteracted,
    }),
    [isPlaying, currentTrackId, volume, hasInteracted, play, pause, toggle, setVolume, crossfadeTo, markInteracted]
  )

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAudioContext(): AudioContextValue {
  const ctx = useContext(AudioContext)
  if (!ctx) throw new Error('useAudioContext must be used within AudioProvider')
  return ctx
}
