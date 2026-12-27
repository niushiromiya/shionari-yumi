import type { MoonPhase } from '@/common/constants/moon-phase'

import { resolveMoonIcon } from './action'
import styles from './styles.module.css'

type MoonIconProps = {
  phase: MoonPhase
  className: string
}

export default function MoonIcon({ phase, className }: MoonIconProps) {
  const icon = resolveMoonIcon(phase, className)

  return (
    <svg className={icon.className} viewBox="0 0 40 40" aria-hidden="true">
      <circle className={styles.disc} cx="20" cy="20" r="14" />
      {icon.showRim && <circle className={styles.rim} cx="20" cy="20" r="14" />}
      {icon.showLit && <path className={styles.lit} d={icon.path} />}
    </svg>
  )
}
