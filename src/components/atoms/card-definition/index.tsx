import type { CardDefinitionBlock } from '@/common/models/archive'
import TriviaShell from '@/components/atoms/trivia-shell'
import TriviaTitle from '@/components/atoms/trivia-title'

import { renderParagraphs } from './action'
import styles from './styles.module.css'

export default function CardDefinition({
  kanji,
  caption,
  quote,
  paragraphs,
  sources,
}: CardDefinitionBlock) {
  return (
    <TriviaShell sources={sources}>
      <div>
        <TriviaTitle glyphs={kanji} />
        <p className={styles.caption}>{caption}</p>
      </div>
      <p className={styles.quote}>{quote}</p>
      {renderParagraphs(paragraphs)}
    </TriviaShell>
  )
}
