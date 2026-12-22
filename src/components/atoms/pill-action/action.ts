import type { PillVariant } from '@/common/constants/pill-variant'

import styles from './styles.module.css'

export function resolvePillClassName(variant: PillVariant) {
  return `${styles.pill} ${styles[variant]}`
}
