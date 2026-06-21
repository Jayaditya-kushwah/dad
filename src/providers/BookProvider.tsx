'use client'

import React, {
  createContext,
  useCallback,
  useMemo,
  useReducer,
} from 'react'
import type { BookState, BookActions, FlipDirection } from '@/types/book'
import { getTotalPages } from '@/lib/content'

interface BookContextValue extends BookState, BookActions {}

export const BookContext = createContext<BookContextValue | null>(null)

type BookAction =
  | { type: 'SET_PAGE'; payload: number; direction: FlipDirection }
  | { type: 'SET_FLIPPING'; payload: boolean }
  | { type: 'SET_LOADED'; payload: boolean }

function bookReducer(state: BookState, action: BookAction): BookState {
  switch (action.type) {
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload, direction: action.direction }
    case 'SET_FLIPPING':
      return { ...state, isFlipping: action.payload }
    case 'SET_LOADED':
      return { ...state, isLoaded: action.payload }
    default:
      return state
  }
}

const totalPages = getTotalPages()

const initialState: BookState = {
  currentPage: 0,
  totalPages,
  direction: 'forward',
  isFlipping: false,
  isLoaded: false,
}

export function BookProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(bookReducer, initialState)

  const goNext = useCallback(() => {
    if (state.isFlipping || state.currentPage >= state.totalPages - 1) return
    dispatch({ type: 'SET_PAGE', payload: state.currentPage + 1, direction: 'forward' })
  }, [state.isFlipping, state.currentPage, state.totalPages])

  const goPrev = useCallback(() => {
    if (state.isFlipping || state.currentPage <= 0) return
    dispatch({ type: 'SET_PAGE', payload: state.currentPage - 1, direction: 'backward' })
  }, [state.isFlipping, state.currentPage])

  const goTo = useCallback(
    (index: number) => {
      if (state.isFlipping) return
      const clamped = Math.max(0, Math.min(index, state.totalPages - 1))
      const direction: FlipDirection = clamped >= state.currentPage ? 'forward' : 'backward'
      dispatch({ type: 'SET_PAGE', payload: clamped, direction })
    },
    [state.isFlipping, state.currentPage, state.totalPages]
  )

  const setIsFlipping = useCallback((v: boolean) => {
    dispatch({ type: 'SET_FLIPPING', payload: v })
  }, [])

  const setIsLoaded = useCallback((v: boolean) => {
    dispatch({ type: 'SET_LOADED', payload: v })
  }, [])

  const value = useMemo<BookContextValue>(
    () => ({
      ...state,
      goNext,
      goPrev,
      goTo,
      setIsFlipping,
      setIsLoaded,
    }),
    [state, goNext, goPrev, goTo, setIsFlipping, setIsLoaded]
  )

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>
}
