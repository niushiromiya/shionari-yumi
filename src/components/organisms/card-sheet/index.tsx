import type { ActiveSheet, SheetMenu } from '@/common/models/archive'
import MoonIcon from '@/components/atoms/moon-icon'
import DeckPicker from '@/components/molecules/deck-picker'
import CardDeck from '@/components/organisms/card-deck'

import { renderPills, useCardSheet } from './action'
import styles from './styles.module.css'

type CardSheetProps = {
  sheet: ActiveSheet | null
  open: boolean
  onClose: () => void
}

type CardSheetPanelProps = {
  menu: SheetMenu
  open: boolean
  onClose: () => void
}

function CardSheetPanel({ menu, open, onClose }: CardSheetPanelProps) {
  const {
    deck,
    picking,
    showBack,
    showPills,
    lastIndex,
    onPick,
    headButton,
    flipped,
    pillsLabel,
    pills,
    closeRef,
    titleId,
  } = useCardSheet(menu, open, onClose)

  return (
    <div
      className={styles.sheet}
      data-open={open}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      inert={!open}
    >
      <div className={styles.head}>
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label={headButton.label}
          onClick={headButton.onClick}
        >
          {!showBack && '✕'}
          {showBack && (
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          )}
        </button>
        <h2 id={titleId} className={styles.title}>
          {menu.title}
        </h2>
        <MoonIcon phase={menu.phase} className={styles.moon} />
      </div>
      {showPills && (
        <div className={styles.pills} role="group" aria-label={pillsLabel}>
          {renderPills(pills)}
        </div>
      )}
      {picking && <DeckPicker decks={menu.decks} focusIndex={lastIndex} onPick={onPick} />}
      {deck && <CardDeck key={deck.id} cards={deck.cards} flipIn={flipped} />}
    </div>
  )
}

export default function CardSheet({ sheet, open, onClose }: CardSheetProps) {
  if (!sheet) {
    return null
  }

  return <CardSheetPanel key={sheet.key} menu={sheet.menu} open={open} onClose={onClose} />
}
