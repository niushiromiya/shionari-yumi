import type { CardPhasesBlock } from '@/common/models/archive'
import AccentText from '@/components/atoms/accent-text'
import TriviaShell from '@/components/atoms/trivia-shell'
import TriviaTitle from '@/components/atoms/trivia-title'

import { renderPhases } from './action'
import styles from './styles.module.css'

export default function CardPhases({ kanji, intro, phases, note, sources }: CardPhasesBlock) {
  return (
    <TriviaShell sources={sources} note={note}>
      <div>
        <TriviaTitle glyphs={kanji} />
        <p>
          <AccentText value={intro} />
        </p>
      </div>
      <div className={styles.phases}>{renderPhases(phases)}</div>
    </TriviaShell>
  )
}
