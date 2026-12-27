import { useEffect, useId, useRef, useState } from 'react'

import type { SheetMenu } from '@/common/models/archive'

export function useCardSheet(menu: SheetMenu, open: boolean, onClose: () => void) {
  const [deckIndex, setDeckIndex] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) {
      return
    }

    closeRef.current?.focus({ preventScroll: true })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return {
    deck: menu.decks[deckIndex],
    showPills: menu.decks.length > 1,
    pillsLabel: `Pilihan ${menu.title}`,
    pills: menu.decks.map((deck, index) => ({
      id: deck.id,
      label: deck.label,
      pressed: index === deckIndex,
      onSelect: () => setDeckIndex(index),
    })),
    closeRef,
    titleId,
  }
}

export function renderPills(pills: ReturnType<typeof useCardSheet>['pills']) {
  return pills.map((pill) => (
    <button key={pill.id} type="button" aria-pressed={pill.pressed} onClick={pill.onSelect}>
      {pill.label}
    </button>
  ))
}
