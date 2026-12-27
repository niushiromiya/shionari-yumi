import LoadingLabel from '@/components/atoms/loading-label'
import LidBox from '@/components/atoms/lid-box'
import { comingSoon } from '@/data/coming-soon'
import { release } from '@/data/release'

import { useBoxReveal } from './action'
import styles from './styles.module.css'

type BoxRevealProps = {
  active: boolean
  ready: boolean
  onDone: () => void
}

export default function BoxReveal({ active, ready, onDone }: BoxRevealProps) {
  const room = useBoxReveal(active, ready, onDone)

  if (!active) {
    return null
  }

  return (
    <div ref={room} className={styles.room}>
      <LidBox brand={comingSoon.processing.brand} />
      <div className={styles.hint} role="status" data-hint>
        <LoadingLabel label={release.opening} />
      </div>
    </div>
  )
}
