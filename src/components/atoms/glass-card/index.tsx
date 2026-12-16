import type { ReactNode } from 'react'

import styles from './styles.module.css'

type GlassCardProps = {
  children: ReactNode
}

export default function GlassCard({ children }: GlassCardProps) {
  return <section className={styles.card}>{children}</section>
}
