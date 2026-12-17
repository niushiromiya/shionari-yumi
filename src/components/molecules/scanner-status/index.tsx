import type { ScannerError } from '@/common/constants/scanner-error'
import type { ScannerStatus } from '@/common/constants/scanner-status'

import { resolveStatusMessage } from './action'
import styles from './styles.module.css'

type ScannerStatusProps = {
  status: ScannerStatus
  error: ScannerError | null
}

export default function ScannerStatusMessage({ status, error }: ScannerStatusProps) {
  const { title, message } = resolveStatusMessage(status, error)

  return (
    <div className={styles.status} role="status" aria-live="polite">
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.message}>{message}</p>
    </div>
  )
}
