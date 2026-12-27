import { useEffect, useRef } from 'react'

import { prefersReducedMotion } from '@/utils/motion'

import { startReveal } from './sequence'

async function loadAssets() {
  try {
    await Promise.all([
      document.fonts.load('400 1em Rufina'),
      document.fonts.load('400 1em "Noto Serif"'),
      document.fonts.load('400 1em "Noto Serif JP"', '汐鳴り弓'),
    ])
    await document.fonts.ready
    await Promise.all(Array.from(document.images, (image) => image.decode()))
  } catch (error) {
    console.warn(error)
  }
}

export function useBoxReveal(active: boolean, ready: boolean, onDone: () => void) {
  const room = useRef<HTMLDivElement>(null)
  const loaded = useRef(false)
  const done = useRef(onDone)

  useEffect(() => {
    done.current = onDone
  })

  useEffect(() => {
    if (ready) {
      loadAssets().then(() => {
        loaded.current = true
      })
    }
  }, [ready])

  useEffect(() => {
    if (!active || !room.current) {
      return
    }

    return startReveal({
      room: room.current,
      reduced: prefersReducedMotion(),
      isReady: () => loaded.current,
      onDone: () => done.current(),
    })
  }, [active])

  return room
}
