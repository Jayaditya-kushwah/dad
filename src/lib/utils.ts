import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Clamp a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * Linear interpolation
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

/**
 * Map a value from one range to another
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin
}

/**
 * Debounce a function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Simple Perlin-style noise (value noise) for candlelight flicker
 */
export function valueNoise(t: number): number {
  const i = Math.floor(t)
  const f = t - i
  const u = f * f * (3 - 2 * f)
  const a = Math.sin(i * 127.1 + 311.7) * 43758.5453
  const b = Math.sin((i + 1) * 127.1 + 311.7) * 43758.5453
  return lerp(a - Math.floor(a), b - Math.floor(b), u)
}

/**
 * Parse simple markdown (bold, italic, paragraphs) to JSX-safe HTML string
 */
export function parseSimpleMarkdown(md: string): string {
  return md
    .split('\n\n')
    .map((para) => {
      let p = para
      // Bold **text**
      p = p.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      // Italic *text*
      p = p.replace(/\*(.+?)\*/g, '<em>$1</em>')
      // Line breaks
      p = p.replace(/\n/g, '<br/>')
      return `<p>${p}</p>`
    })
    .join('')
}

/**
 * Generate random float in range
 */
export function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

/**
 * Pad a number with leading zeros
 */
export function pad(n: number, width: number = 2): string {
  return String(n).padStart(width, '0')
}

/**
 * Check if we are running on the client side
 */
export const isClient = typeof window !== 'undefined'

/**
 * Check if the device supports touch input
 */
export function isTouchDevice(): boolean {
  if (!isClient) return false
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0
}
