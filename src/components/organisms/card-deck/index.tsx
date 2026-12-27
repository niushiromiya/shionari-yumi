import type { ArchiveCard as Card } from '@/common/models/archive'

import { renderCards, renderDots, useCardDeck } from './action'
import styles from './styles.module.css'

type CardDeckProps = {
  cards: Card[]
  flipIn?: boolean
}

export default function CardDeck({ cards, flipIn = false }: CardDeckProps) {
  const { stackRef, empty, showDots, status, items, handlers } = useCardDeck(cards)

  if (empty) {
    return <p className={styles.empty}>Isi menyusul.</p>
  }

  return (
    <div className={styles.deck} data-flip={flipIn}>
      <div
        ref={stackRef}
        className={styles.stack}
        tabIndex={0}
        role="group"
        aria-label="Tumpukan kartu. Geser kartu atau pakai tombol panah."
        {...handlers}
      >
        {renderCards(items)}
      </div>
      {showDots && <div className={styles.dots}>{renderDots(items)}</div>}
      <p className={styles.live} aria-live="polite">
        {status}
      </p>
    </div>
  )
}
