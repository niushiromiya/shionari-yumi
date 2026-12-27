import ArchiveCard from '@/components/molecules/archive-card'

import styles from './styles.module.css'

import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'

import { ArchiveTiming } from '@/common/constants/archive-timing'
import { Gesture } from '@/common/constants/gesture'
import { Swipe } from '@/common/constants/swipe'
import type { ArchiveCard as Card } from '@/common/models/archive'
import { resolveCardPose, resolveSwipe, wrapIndex, type CardDrag } from '@/utils/card-deck'

type Press = {
  id: number
  x: number
  y: number
  time: number
  width: number
  moving: boolean
}

function resolveCardStyle(index: number, current: number, total: number, drag: CardDrag | null) {
  const pose = resolveCardPose(index, current, total, drag)

  return {
    transform: `translate3d(${pose.x}, ${pose.y}px, 0) rotate(${pose.rotate}deg) scale(${pose.scale})`,
    opacity: pose.opacity,
    zIndex: pose.zIndex,
  }
}

function isDragged(index: number, current: number, total: number, drag: CardDrag | null) {
  return drag !== null && (index === current || index === wrapIndex(current - 1, total))
}

export function useCardDeck(cards: Card[]) {
  const total = cards.length
  const [current, setCurrent] = useState(0)
  const [drag, setDrag] = useState<CardDrag | null>(null)
  const stackRef = useRef<HTMLDivElement>(null)
  const press = useRef<Press | null>(null)

  const goTo = (index: number) => setCurrent(wrapIndex(index, total))

  useEffect(() => {
    const stack = stackRef.current

    if (!stack) {
      return
    }

    let lockedUntil = 0

    function onWheel(event: WheelEvent) {
      if (Math.abs(event.deltaX) < Math.abs(event.deltaY)) {
        return
      }

      event.preventDefault()

      if (Math.abs(event.deltaX) < Gesture.DECK_WHEEL_PX || Date.now() < lockedUntil) {
        return
      }

      lockedUntil = Date.now() + ArchiveTiming.WHEEL_LOCK_MS
      setCurrent((value) => wrapIndex(value + Math.sign(event.deltaX), total))
    }

    stack.addEventListener('wheel', onWheel, { passive: false })
    return () => stack.removeEventListener('wheel', onWheel)
  }, [total])

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return
    }

    press.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: Date.now(),
      width: event.currentTarget.clientWidth || Swipe.FALLBACK_WIDTH,
      moving: false,
    }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = press.current

    if (!start || event.pointerId !== start.id) {
      return
    }

    const dx = event.clientX - start.x

    if (!start.moving) {
      const dy = event.clientY - start.y

      if (Math.abs(dx) <= Gesture.DRAG_START_PX || Math.abs(dx) <= Math.abs(dy)) {
        return
      }

      start.moving = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }

    setDrag({ dx, width: start.width })
  }

  function onPointerEnd(event: PointerEvent<HTMLDivElement>) {
    const start = press.current

    if (!start || event.pointerId !== start.id) {
      return
    }

    press.current = null
    setDrag(null)

    if (!start.moving) {
      return
    }

    const dx = event.clientX - start.x
    setCurrent(resolveSwipe(current, total, dx, Date.now() - start.time, start.width))
  }

  function onPointerCancel(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerId !== press.current?.id) {
      return
    }

    press.current = null
    setDrag(null)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault()
        goTo(current + 1)
        return
      case 'ArrowLeft':
        event.preventDefault()
        goTo(current - 1)
        return
    }
  }

  return {
    stackRef,
    empty: total === 0,
    showDots: total > 1,
    status: `Kartu ${current + 1} dari ${total}`,
    items: cards.map((card, index) => ({
      card,
      active: index === current,
      hidden: index !== current,
      dragging: isDragged(index, current, total, drag),
      style: resolveCardStyle(index, current, total, drag),
      label: `Kartu ${index + 1} dari ${total}`,
      onSelect: () => goTo(index),
    })),
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel,
      onKeyDown,
    },
  }
}

type DeckItems = ReturnType<typeof useCardDeck>['items']

export function renderCards(items: DeckItems) {
  return items.map((item) => (
    <div
      key={item.card.id}
      className={styles.card}
      data-dragging={item.dragging}
      aria-hidden={item.hidden}
      inert={item.hidden}
      style={item.style}
    >
      <ArchiveCard card={item.card} />
    </div>
  ))
}

export function renderDots(items: DeckItems) {
  return items.map((item) => (
    <button
      key={item.card.id}
      type="button"
      aria-label={item.label}
      aria-current={item.active}
      onClick={item.onSelect}
    />
  ))
}
