import type { ArchiveCard as Card } from '@/common/models/archive'

import { renderCardBlocks } from './action'
import styles from './styles.module.css'

type ArchiveCardProps = {
  card: Card
}

export default function ArchiveCard({ card }: ArchiveCardProps) {
  return (
    <div className={styles.frame}>
      <div className={styles.body}>{renderCardBlocks(card)}</div>
    </div>
  )
}
