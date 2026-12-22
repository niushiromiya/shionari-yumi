import type { ArchiveStep } from '@/common/constants/archive-step'

import { useNightSky } from './action'
import styles from './styles.module.css'

type NightSkyProps = {
  step: ArchiveStep
}

export default function NightSky({ step }: NightSkyProps) {
  const { stars, meteors } = useNightSky(step)

  return (
    <div className={styles.sky} aria-hidden="true">
      {stars.map((star) => (
        <i key={star.id} className={styles.star} style={star.style} />
      ))}
      {meteors.map((meteor) => (
        <span
          key={meteor.id}
          className={styles.meteor}
          style={meteor.style}
          onAnimationEnd={meteor.onEnd}
        />
      ))}
    </div>
  )
}
