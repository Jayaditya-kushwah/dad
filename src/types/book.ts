export type PageType = 'cover' | 'photo' | 'video' | 'letter' | 'timeline' | 'milestone'

export type LayoutMode = 'fold-cover' | 'fold-inner' | 'mobile' | 'desktop'

export type ViewportMode = 'cover' | 'inner' | 'standard'

export type FlipDirection = 'forward' | 'backward'

export interface TimelineEvent {
  year: string
  label: string
  description?: string
}

export interface MusicTrack {
  id: string
  title: string
  src: string
  loop: boolean
}

export interface BookPage {
  id: string
  type: PageType
  title?: string
  subtitle?: string
  date?: string
  imageSrc?: string
  imageAlt?: string
  caption?: string
  videoUrl?: string
  videoPoster?: string
  letterBody?: string
  letterSignature?: string
  events?: TimelineEvent[]
  icon?: string
  description?: string
  backgroundColorHex?: string
  textColorHex?: string
  audioTrackId?: string
}

export interface BookState {
  currentPage: number
  totalPages: number
  direction: FlipDirection
  isFlipping: boolean
  isLoaded: boolean
}

export interface BookActions {
  goNext: () => void
  goPrev: () => void
  goTo: (index: number) => void
  setIsFlipping: (v: boolean) => void
  setIsLoaded: (v: boolean) => void
}

export interface FoldableState {
  isFolded: boolean
  isUnfolded: boolean
  hingeX: number
  viewportMode: ViewportMode
}

export interface AudioState {
  isPlaying: boolean
  currentTrackId: string | null
  volume: number
  hasInteracted: boolean
}

export interface AudioActions {
  play: (trackId?: string) => void
  pause: () => void
  toggle: () => void
  setVolume: (v: number) => void
  crossfadeTo: (trackId: string) => void
  markInteracted: () => void
}

export interface SwipeState {
  startX: number
  startY: number
  isDragging: boolean
}

export interface PageFlipRef {
  flipForward: () => Promise<void>
  flipBackward: () => Promise<void>
}
