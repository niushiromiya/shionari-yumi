import type { CardTextBlock } from '@/common/models/archive'

import styles from './styles.module.css'

export default function CardText({ element: Element, style, text, lang }: CardTextBlock) {
  return (
    <Element className={styles[style]} lang={lang}>
      {text}
    </Element>
  )
}
