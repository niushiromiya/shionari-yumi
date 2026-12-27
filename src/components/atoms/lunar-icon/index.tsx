import type { LunarPhase } from '@/common/constants/lunar-phase'

import styles from './styles.module.css'

type LunarIconProps = {
  phase: LunarPhase
  label?: string
  className?: string
}

export default function LunarIcon({ phase, label, className = '' }: LunarIconProps) {
  return (
    <span
      className={`${styles.icon} ${className}`}
      data-phase={phase}
      role={label && 'img'}
      aria-label={label}
      aria-hidden={!label}
    />
  )
}
