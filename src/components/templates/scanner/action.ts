import styles from './styles.module.css'

export function resolveOverlayClassName(docked: boolean) {
  return [styles.overlay, docked && styles.docked].filter(Boolean).join(' ')
}
