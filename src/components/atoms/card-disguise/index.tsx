import type { CSSProperties } from 'react'

import type { CardDisguiseBlock, NameGlyph } from '@/common/models/archive'

import styles from './styles.module.css'

type NameProps = {
  glyphs: NameGlyph[]
}

function Name({ glyphs }: NameProps) {
  return (
    <p className={styles.name} lang="ja">
      {glyphs.map(({ text, accent, splitAt }) => (
        <span
          key={text}
          className={styles.glyph}
          data-accent={accent}
          data-split={splitAt !== undefined}
          style={{ '--split': `${splitAt}em` } as CSSProperties}
        >
          {text}
        </span>
      ))}
    </p>
  )
}

export default function CardDisguise({ alias, between, real, pieces, closing }: CardDisguiseBlock) {
  return (
    <div className={styles.disguise}>
      <div>
        <Name glyphs={alias.kanji} />
        <p>{alias.reading}</p>
        <p className={styles.muted}>{alias.note}</p>
      </div>
      <p>{between}</p>
      <div className={styles.real}>
        <Name glyphs={real.kanji} />
        <p>{real.reading}</p>
      </div>
      <p>{pieces}</p>
      <p>{closing}</p>
    </div>
  )
}
