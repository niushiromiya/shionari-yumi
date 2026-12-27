import { Opening } from '@/common/constants/opening'
import OpenBox from '@/components/atoms/open-box'
import PillAction from '@/components/atoms/pill-action'
import { comingSoon } from '@/data/coming-soon'
import { release } from '@/data/release'
import { useOpening } from '@/hooks/use-opening'

import styles from './styles.module.css'

type ParcelArrivalProps = {
  onOpened: () => void
}

export default function ParcelArrival({ onOpened }: ParcelArrivalProps) {
  const { opening, open } = useOpening(onOpened, Opening.PARCEL_MS)

  return (
    <main className={styles.sky}>
      <h1 className={styles.title}>{release.arrived}</h1>
      <OpenBox brand={comingSoon.processing.brand} opened={opening} />
      <div className={styles.action} data-hidden={opening}>
        <PillAction label={release.openParcel} onClick={open} />
      </div>
    </main>
  )
}
