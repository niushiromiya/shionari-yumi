import { useEffect, useRef, useState } from 'react'

import { ArchiveTiming } from '@/common/constants/archive-timing'
import { CardLayout } from '@/common/constants/card-layout'
import { FrameTag } from '@/common/constants/frame-tag'
import { PullState } from '@/common/constants/pull-state'
import type { ArchiveDeck } from '@/common/models/archive'
import CardFrame from '@/components/atoms/card-frame'
import { prefersReducedMotion } from '@/utils/motion'

import styles from './styles.module.css'

function resolvePull(index: number, pulled: number | null) {
  if (pulled === null) {
    return PullState.IDLE
  }

  if (pulled === index) {
    return PullState.CHOSEN
  }

  return PullState.OTHER
}

export function useDeckPicker(
  focusIndex: number | null,
  onPick: (index: number, flip: boolean) => void,
) {
  const listRef = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const [pulled, setPulled] = useState<number | null>(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (focusIndex === null) {
      return
    }

    listRef.current?.querySelectorAll('button')[focusIndex]?.focus({ preventScroll: true })
  }, [focusIndex])

  function select(index: number) {
    if (pulled !== null) {
      return
    }

    if (prefersReducedMotion()) {
      onPick(index, false)
      return
    }

    setPulled(index)
    timer.current = window.setTimeout(() => onPick(index, true), ArchiveTiming.PULL_MS)
  }

  return { listRef, pulled, select }
}

export function renderChoices(
  decks: ArchiveDeck[],
  focusIndex: number | null,
  { pulled, select }: ReturnType<typeof useDeckPicker>,
) {
  return decks.map((deck, index) => (
    <button
      key={deck.id}
      type="button"
      className={styles.choice}
      data-pull={resolvePull(index, pulled)}
      data-returned={index === focusIndex}
      onClick={() => select(index)}
    >
      <CardFrame layout={CardLayout.FILL} tag={FrameTag.INLINE}>
        <span className={styles.face}>
          <span className={styles.glyph} lang="ja">
            <small>{deck.cover?.reading}</small>
            <b>{deck.cover?.kanji}</b>
          </span>
          <span>{deck.label}</span>
        </span>
      </CardFrame>
    </button>
  ))
}
