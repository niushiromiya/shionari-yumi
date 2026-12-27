import Furigana from '@/components/atoms/furigana'

import styles from './styles.module.css'

import type { HomophoneContent } from '@/common/models/archive'

export function resolveMeanings(meanings: HomophoneContent['meanings']) {
  return meanings.map((entry) => ({ id: entry.term.map(({ text }) => text).join(''), ...entry }))
}

export function renderMeanings(meanings: HomophoneContent['meanings']) {
  return resolveMeanings(meanings).map(({ id, term, meaning }) => (
    <div key={id} className={styles.row}>
      <dt>
        <Furigana glyphs={term} />
      </dt>
      <dd>{meaning}</dd>
    </div>
  ))
}
