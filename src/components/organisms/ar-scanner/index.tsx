import type { RefObject } from 'react'

import styles from './styles.module.css'

type ArScannerProps = {
  containerRef: RefObject<HTMLDivElement | null>
}

export default function ArScanner({ containerRef }: ArScannerProps) {
  return <div ref={containerRef} className={styles.view} />
}
