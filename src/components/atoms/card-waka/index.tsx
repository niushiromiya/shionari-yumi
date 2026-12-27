import type { CardWakaBlock } from '@/common/models/archive'

import { renderPoemLines, renderRomajiLines } from './action'
import styles from './styles.module.css'

export default function CardWaka(props: CardWakaBlock) {
  const { poet, translation, source } = props

  return (
    <div className={styles.waka}>
      <p className={styles.poem} lang="ja">
        {renderPoemLines(props)}
        <span className={styles.poet}>{poet}</span>
      </p>
      <div className={styles.below}>
        <p className={styles.romaji}>{renderRomajiLines(props)}</p>
        <p>{translation}</p>
        <p className={styles.muted}>{source}</p>
      </div>
    </div>
  )
}
