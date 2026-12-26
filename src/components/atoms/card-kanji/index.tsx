import type { CardKanjiBlock } from '@/common/models/archive'

import styles from './styles.module.css'

export default function CardKanji({ character, onyomi, kunyomi, meanings }: CardKanjiBlock) {
  return (
    <div className={styles.kanjiCard}>
      <header className={styles.head}>
        <h3 className={styles.character} lang="ja">
          {character}
        </h3>
        <div className={styles.readings}>
          {onyomi && (
            <div className={styles.onyomi}>
              <h4>on'yomi</h4>
              <ul>
                {onyomi.map(({ kana, romaji }) => (
                  <li key={kana}>
                    <span lang="ja">{kana}</span>
                    <small>{romaji}</small>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {kunyomi && (
            <div className={styles.kunyomi}>
              <h4>kun'yomi</h4>
              <ul>
                {kunyomi.map(({ kana, romaji }) => (
                  <li key={kana}>
                    <span lang="ja">{kana}</span>
                    <small>{romaji}</small>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>
      <section className={styles.section}>
        <h4>arti</h4>
        <ol>
          {meanings.map((meaning) => (
            <li key={meaning}>{meaning}</li>
          ))}
        </ol>
      </section>
    </div>
  )
}
