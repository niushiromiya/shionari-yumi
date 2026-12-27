import type { ArchiveDeck } from '@/common/models/archive'

import { renderChoices, useDeckPicker } from './action'
import styles from './styles.module.css'

type DeckPickerProps = {
  decks: ArchiveDeck[]
  focusIndex: number | null
  onPick: (index: number, flip: boolean) => void
}

export default function DeckPicker({ decks, focusIndex, onPick }: DeckPickerProps) {
  const picker = useDeckPicker(focusIndex, onPick)

  return (
    <div className={styles.picker}>
      <div ref={picker.listRef} className={styles.list}>
        {renderChoices(decks, focusIndex, picker)}
      </div>
    </div>
  )
}
