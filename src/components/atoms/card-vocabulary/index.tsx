import type { VocabularyEntry } from '@/common/models/archive'

import styles from './styles.module.css'

type CardVocabularyProps = {
  entries: VocabularyEntry[]
}

export default function CardVocabulary({ entries }: CardVocabularyProps) {
  return (
    <dl className={styles.vocabulary}>
      {entries.map((entry) => (
        <div key={entry.term}>
          <dt lang="ja">{entry.term}</dt>
          <dd>{entry.definition}</dd>
        </div>
      ))}
    </dl>
  )
}
