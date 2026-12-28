import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, TouchEvent, WheelEvent } from 'react'

import { ArchiveStep } from '@/common/constants/archive-step'
import { ArchiveTiming } from '@/common/constants/archive-timing'
import { Gesture } from '@/common/constants/gesture'
import { startEntrance } from '@/components/organisms/box-reveal/sequence'
import { resolveMoonPaths } from '@/utils/reflection'

export const moon = resolveMoonPaths(1)

function useStepGestures(sheetOpen: boolean, onStep: (step: ArchiveStep) => void) {
  const touchY = useRef<number | null>(null)
  const lockedUntil = useRef(0)

  function go(distance: number) {
    if (sheetOpen || Date.now() < lockedUntil.current) {
      return
    }

    lockedUntil.current = Date.now() + ArchiveTiming.STEP_LOCK_MS

    if (distance > 0) {
      onStep(ArchiveStep.MENU)
      return
    }

    onStep(ArchiveStep.INTRO)
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      switch (event.key) {
        case 'ArrowDown':
        case 'PageDown':
          go(1)
          return
        case 'ArrowUp':
        case 'PageUp':
          go(-1)
          return
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  })

  return {
    onWheel: (event: WheelEvent) => {
      if (Math.abs(event.deltaY) > Gesture.STEP_WHEEL_PX) {
        go(event.deltaY)
      }
    },
    onTouchStart: (event: TouchEvent) => {
      touchY.current = event.touches[0].clientY
    },
    onTouchMove: (event: TouchEvent) => {
      if (touchY.current === null) {
        return
      }

      const distance = touchY.current - event.touches[0].clientY

      if (Math.abs(distance) > Gesture.STEP_TOUCH_PX) {
        touchY.current = null
        go(distance)
      }
    },
    onTouchEnd: () => {
      touchY.current = null
    },
  }
}

function useEntrance(step: ArchiveStep, revealing: boolean) {
  const [pending, setPending] = useState(() => !revealing && step === ArchiveStep.INTRO)

  if (pending && step !== ArchiveStep.INTRO) {
    setPending(false)
  }

  useLayoutEffect(() => {
    if (pending) {
      return startEntrance()
    }
  }, [pending])
}

export function useArchiveTemplate(
  step: ArchiveStep,
  sheetOpen: boolean,
  menuCount: number,
  onStep: (step: ArchiveStep) => void,
  revealing: boolean,
) {
  useEntrance(step, revealing)

  return {
    gestures: useStepGestures(sheetOpen, onStep),
    intro: step === ArchiveStep.INTRO,
    screenStyle: { '--count': menuCount } as CSSProperties,
    onShowIntro: () => onStep(ArchiveStep.INTRO),
    onShowMenu: () => onStep(ArchiveStep.MENU),
  }
}

export function renderTitleWords(words: string[]) {
  return words.map((word) => <span key={word}>{word}</span>)
}
