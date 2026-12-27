import Parcel from '@/components/atoms/parcel'
import { comingSoon } from '@/data/coming-soon'

import styles from './styles.module.css'

type OrderProcessingProps = {
  label?: string
}

export default function OrderProcessing({
  label = comingSoon.processing.label,
}: OrderProcessingProps) {
  const { processing } = comingSoon

  return (
    <main className={styles.sky}>
      <div className={styles.content} role="status">
        <Parcel brand={processing.brand} />
        <p className={styles.label}>
          {label}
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
