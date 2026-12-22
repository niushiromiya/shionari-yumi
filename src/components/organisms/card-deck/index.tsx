import type { ArchiveCard as Card } from '@/common/models/archive'
import ArchiveCard from '@/components/molecules/archive-card'

import { useCardDeck } from './action'
import styles from './styles.module.css'

type CardDeckProps = {
  cards: Card[]
}

export default function CardDeck({ cards }: CardDeckProps) {
  const { stackRef, empty, showDots, status, items, handlers } = useCardDeck(cards)

  if (empty) {
    return <p className={styles.empty}>Isi menyusul.</p>
  }

  return (
    <div className={styles.deck}>
      <div
        ref={stackRef}
        className={styles.stack}
        tabIndex={0}
        role="group"
        aria-label="Tumpukan kartu. Geser kartu atau pakai tombol panah."
        {...handlers}
      >
        {items.map((item) => (
          <div
            key={item.card.id}
            className={styles.card}
            data-dragging={item.dragging}
            aria-hidden={item.hidden}
            style={item.style}
          >
            <ArchiveCard card={item.card} />
          </div>
        ))}
      </div>
      {showDots && (
        <div className={styles.dots}>
          {items.map((item) => (
            <button
              key={item.card.id}
              type="button"
              aria-label={item.label}
              aria-current={item.active}
              onClick={item.onSelect}
            />
          ))}
        </div>
      )}
      <p className={styles.live} aria-live="polite">
        {status}
      </p>
    </div>
  )
}
