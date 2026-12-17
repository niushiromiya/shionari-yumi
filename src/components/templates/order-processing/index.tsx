import Parcel from '@/components/atoms/parcel'
import { comingSoon } from '@/data/coming-soon'

import styles from './styles.module.css'

export default function OrderProcessing() {
  const { processing } = comingSoon

  return (
    <main className={styles.sky}>
      <div className={styles.content} role="status">
        <Parcel brand={processing.brand} />
        <p className={styles.label}>
          {processing.label}
          <span className={styles.dots} aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
      </div>
    </main>
  )
}
