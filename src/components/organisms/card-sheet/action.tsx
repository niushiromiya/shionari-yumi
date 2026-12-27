import { useEffect, useId, useRef, useState } from 'react'

import type { SheetMenu } from '@/common/models/archive'

function resolveInitialDeck(hasPicker: boolean) {
  if (hasPicker) {
    return null
  }

  return 0
}

function resolveHeadButton(showBack: boolean, onBack: () => void, onClose: () => void) {
  if (showBack) {
    return { label: 'Kembali', onClick: onBack }
  }

  return { label: 'Tutup dan kembali ke menu', onClick: onClose }
}

export function useCardSheet(menu: SheetMenu, open: boolean, onClose: () => void) {
  const hasPicker = menu.decks.every((deck) => deck.cover)
  const [deckIndex, setDeckIndex] = useState<number | null>(() => resolveInitialDeck(hasPicker))
  const [lastIndex, setLastIndex] = useState<number | null>(null)
  const [flipped, setFlipped] = useState(false)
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

  function onPick(index: number, flip: boolean) {
    setFlipped(flip)
    setDeckIndex(index)
  }

  function onBack() {
    setLastIndex(deckIndex)
    setDeckIndex(null)
  }

  const showBack = hasPicker && deckIndex !== null

  return {
    deck: menu.decks[deckIndex ?? -1],
    picking: deckIndex === null,
    showBack,
    headButton: resolveHeadButton(showBack, onBack, onClose),
    showPills: !hasPicker && menu.decks.length > 1,
    lastIndex,
    onPick,
    flipped,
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
