import type { NameGlyph } from '@/common/models/archive'
import Furigana from '@/components/atoms/furigana'

import styles from './styles.module.css'

type TriviaTitleProps = {
  glyphs: NameGlyph[]
}

export default function TriviaTitle({ glyphs }: TriviaTitleProps) {
  return (
    <p className={styles.title}>
      <Furigana glyphs={glyphs} />
    </p>
  )
}
