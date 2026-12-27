import type { CardDialogueBlock } from '@/common/models/archive'

import { renderExchanges, renderParagraphs } from './action'
import styles from './styles.module.css'

export default function CardDialogue(props: CardDialogueBlock) {
  return (
    <div className={styles.dialogue}>
      {renderExchanges(props)}
      {renderParagraphs(props)}
    </div>
  )
}
