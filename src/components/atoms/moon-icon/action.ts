import type { MoonPhase } from '@/common/constants/moon-phase'
import { resolveLitPath } from '@/utils/moon-phase'

import styles from './styles.module.css'

export function resolveMoonIcon(phase: MoonPhase, className: string) {
  const path = resolveLitPath(phase)

  return {
    className: `${styles.moon} ${className}`,
    path: path ?? '',
    showRim: path === null,
    showLit: path !== null,
  }
}
