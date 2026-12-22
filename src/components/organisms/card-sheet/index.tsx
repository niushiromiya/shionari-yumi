import type { ActiveSheet, SheetMenu } from '@/common/models/archive'
import MoonIcon from '@/components/atoms/moon-icon'
import CardDeck from '@/components/organisms/card-deck'

import { useCardSheet } from './action'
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
  const { deck, showPills, pillsLabel, pills, closeRef, titleId } = useCardSheet(
    menu,
    open,
    onClose,
  )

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
          aria-label="Tutup dan kembali ke menu"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 id={titleId} className={styles.title}>
          {menu.title}
        </h2>
        <MoonIcon phase={menu.phase} className={styles.moon} />
      </div>
      {showPills && (
        <div className={styles.pills} role="group" aria-label={pillsLabel}>
          {pills.map((pill) => (
            <button key={pill.id} type="button" aria-pressed={pill.pressed} onClick={pill.onSelect}>
              {pill.label}
            </button>
          ))}
        </div>
      )}
      {deck && <CardDeck key={deck.id} cards={deck.cards} />}
    </div>
  )
}

export default function CardSheet({ sheet, open, onClose }: CardSheetProps) {
  if (!sheet) {
    return null
  }

  return <CardSheetPanel key={sheet.key} menu={sheet.menu} open={open} onClose={onClose} />
}
