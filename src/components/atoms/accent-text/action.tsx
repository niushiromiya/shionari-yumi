import { splitAccent } from '@/utils/accent-text'

import styles from './styles.module.css'

export function renderAccentText(value: string) {
  return splitAccent(value).map(({ id, text, accent }) => (
    <span key={id} className={styles.part} data-accent={accent}>
      {text}
    </span>
  ))
}
