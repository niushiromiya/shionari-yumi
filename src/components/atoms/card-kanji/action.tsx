import styles from './styles.module.css'

import type { KanjiReading } from '@/common/models/archive'

type KanjiInput = {
  onyomi?: KanjiReading[]
  kunyomi?: KanjiReading[]
  meanings: string[]
}

function listReadings(readings: KanjiReading[] = []) {
  return readings.map((reading) => ({ id: reading.kana, ...reading }))
}

export function resolveKanji({ onyomi, kunyomi, meanings }: KanjiInput) {
  const groups = [
    { id: 'onyomi', title: "on'yomi", readings: listReadings(onyomi) },
    { id: 'kunyomi', title: "kun'yomi", readings: listReadings(kunyomi) },
  ]

  return {
    readingGroups: groups.filter((group) => group.readings.length > 0),
    meaningItems: meanings.map((text) => ({ id: text, text })),
  }
}

function renderReadings(readings: ReturnType<typeof listReadings>) {
  return readings.map(({ id, kana, romaji }) => (
    <li key={id}>
      <span lang="ja">{kana}</span>
      <small>{romaji}</small>
    </li>
  ))
}

export function renderReadingGroups(content: KanjiInput) {
  return resolveKanji(content).readingGroups.map((group) => (
    <div key={group.id} className={styles[group.id]}>
      <h4>{group.title}</h4>
      <ul>{renderReadings(group.readings)}</ul>
    </div>
  ))
}

export function renderMeanings(content: KanjiInput) {
  return resolveKanji(content).meaningItems.map(({ id, text }) => <li key={id}>{text}</li>)
}
