import type { CardKanjiBlock } from '@/common/models/archive'

import { renderMeanings, renderReadingGroups } from './action'
import styles from './styles.module.css'

export default function CardKanji(props: CardKanjiBlock) {
  return (
    <div className={styles.kanjiCard}>
      <header className={styles.head}>
        <h3 className={styles.character} lang="ja">
          {props.character}
        </h3>
        <div className={styles.readings}>{renderReadingGroups(props)}</div>
      </header>
      <section className={styles.section}>
        <h4>arti</h4>
        <ol>{renderMeanings(props)}</ol>
      </section>
    </div>
  )
}
