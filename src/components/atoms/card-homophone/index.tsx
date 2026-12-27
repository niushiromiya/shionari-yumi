import type { CardHomophoneBlock } from '@/common/models/archive'
import AccentText from '@/components/atoms/accent-text'
import TriviaShell from '@/components/atoms/trivia-shell'
import TriviaTitle from '@/components/atoms/trivia-title'

import { renderMeanings } from './action'
import styles from './styles.module.css'

export default function CardHomophone({
  kanji,
  intro,
  meanings,
  closing,
  sources,
}: CardHomophoneBlock) {
  return (
    <TriviaShell sources={sources}>
      <div>
        <TriviaTitle glyphs={kanji} />
        <p>
          <AccentText value={intro} />
        </p>
      </div>
      <dl className={styles.meanings}>{renderMeanings(meanings)}</dl>
      <p>{closing}</p>
    </TriviaShell>
  )
}
