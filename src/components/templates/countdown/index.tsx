import Parcel from '@/components/atoms/parcel'
import { comingSoon } from '@/data/coming-soon'
import { release } from '@/data/release'
import type { Remaining } from '@/utils/countdown'

import { renderUnits } from './action'
import styles from './styles.module.css'

type CountdownProps = {
  remaining: Remaining
}

export default function Countdown({ remaining }: CountdownProps) {
  return (
    <main className={styles.sky}>
      <Parcel brand={comingSoon.processing.brand} still />
      <h1 className={styles.title}>{release.title}</h1>
      <ul className={styles.units} role="timer">
        {renderUnits(remaining)}
      </ul>
      <p className={styles.caption}>{release.caption}</p>
    </main>
  )
}
