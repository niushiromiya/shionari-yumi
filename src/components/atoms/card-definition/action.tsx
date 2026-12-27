import styles from './styles.module.css'

import { splitAccent } from '@/utils/accent-text'

export function resolveParagraphs(paragraphs: string[]) {
  return paragraphs.map((paragraph) => ({ id: paragraph, parts: splitAccent(paragraph) }))
}

export function renderParagraphs(paragraphs: string[]) {
  return resolveParagraphs(paragraphs).map(({ id, parts }) => <p key={id}>{renderParts(parts)}</p>)
}

function renderParts(parts: ReturnType<typeof splitAccent>) {
  return parts.map((part) => (
    <span key={part.id} className={styles.part} data-accent={part.accent}>
      {part.text}
    </span>
  ))
}
