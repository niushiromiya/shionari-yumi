import type { CardDisguiseBlock, NameGlyph } from '@/common/models/archive'

import { renderNameGlyphs } from './action'
import styles from './styles.module.css'

type NameProps = {
  glyphs: NameGlyph[]
}

function Name({ glyphs }: NameProps) {
  return (
    <p className={styles.name} lang="ja">
      {renderNameGlyphs(glyphs)}
    </p>
  )
}

export default function CardDisguise({ alias, between, real, closing }: CardDisguiseBlock) {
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
      <p>{closing}</p>
    </div>
  )
}
