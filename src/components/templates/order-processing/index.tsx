import LoadingLabel from '@/components/atoms/loading-label'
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
        <LoadingLabel label={label} />
      </div>
    </main>
  )
}
