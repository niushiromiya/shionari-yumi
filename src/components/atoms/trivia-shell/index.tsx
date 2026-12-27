import type { ReactNode } from 'react'

import type { TriviaSource } from '@/common/models/archive'

import { renderSources } from './action'
import styles from './styles.module.css'

type TriviaShellProps = {
  sources: TriviaSource[]
  note?: string
  children: ReactNode
}

export default function TriviaShell({ sources, note, children }: TriviaShellProps) {
  return (
    <div className={styles.trivia}>
      {children}
      <p className={styles.sources}>
        {note && <span>{note} </span>}
        Sumber: {renderSources(sources)}
      </p>
    </div>
  )
}
