import type { ArchiveStep } from '@/common/constants/archive-step'

import { renderMeteors, renderStars, useNightSky } from './action'
import styles from './styles.module.css'

type NightSkyProps = {
  step: ArchiveStep
}

export default function NightSky({ step }: NightSkyProps) {
  const { stars, meteors } = useNightSky(step)

  return (
    <div className={styles.sky} aria-hidden="true" data-reveal="stars">
      {renderStars(stars)}
      {renderMeteors(meteors)}
    </div>
  )
}
