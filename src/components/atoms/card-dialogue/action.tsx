import AccentText from '@/components/atoms/accent-text'

import styles from './styles.module.css'

import type { DialogueContent } from '@/common/models/archive'

export function resolveDialogue({ exchanges, paragraphs }: DialogueContent) {
  return {
    exchangeItems: exchanges.map((exchange) => ({ id: exchange.speech, ...exchange })),
    paragraphItems: paragraphs.map((text) => ({ id: text, text })),
  }
}

export function renderExchanges(content: DialogueContent) {
  return resolveDialogue(content).exchangeItems.map(({ id, speech, speaker }) => (
    <div key={id} className={styles.exchange}>
      <p className={styles.speech}>
        <AccentText value={speech} />
      </p>
      <p className={styles.muted}>{speaker}</p>
    </div>
  ))
}

export function renderParagraphs(content: DialogueContent) {
  return resolveDialogue(content).paragraphItems.map(({ id, text }) => (
    <p key={id}>
      <AccentText value={text} />
    </p>
  ))
}
