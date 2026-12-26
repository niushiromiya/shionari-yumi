import { splitAccent } from '@/utils/accent-text'

import styles from './styles.module.css'

type AccentTextProps = {
  value: string
}

export default function AccentText({ value }: AccentTextProps) {
  return splitAccent(value).map(({ id, text, accent }) => (
    <span key={id} className={styles.part} data-accent={accent}>
      {text}
    </span>
  ))
}
