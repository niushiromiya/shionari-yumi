import type { CardDialogueBlock } from '@/common/models/archive'
import AccentText from '@/components/atoms/accent-text'

import styles from './styles.module.css'

export default function CardDialogue({ exchanges, paragraphs }: CardDialogueBlock) {
  return (
    <div className={styles.dialogue}>
      {exchanges.map(({ speech, speaker }) => (
        <div key={speech} className={styles.exchange}>
          <p className={styles.speech}>
            <AccentText value={speech} />
          </p>
          <p className={styles.muted}>{speaker}</p>
        </div>
      ))}
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          <AccentText value={paragraph} />
        </p>
      ))}
    </div>
  )
}
