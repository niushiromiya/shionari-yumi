import type { CSSProperties } from 'react'

import type { CardWakaBlock } from '@/common/models/archive'

import styles from './styles.module.css'

export default function CardWaka({ lines, poet, romaji, translation, source }: CardWakaBlock) {
  return (
    <div className={styles.waka}>
      <p className={styles.poem} lang="ja">
        {lines.map((line, index) => (
          <span key={line} style={{ '--step': index } as CSSProperties}>
            {line}
          </span>
        ))}
        <span className={styles.poet}>{poet}</span>
      </p>
      <div className={styles.below}>
        <p className={styles.romaji}>
          {romaji.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <p>{translation}</p>
        <p className={styles.muted}>{source}</p>
      </div>
    </div>
  )
}
