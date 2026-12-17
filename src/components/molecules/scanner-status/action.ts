import type { ScannerError } from '@/common/constants/scanner-error'
import { ScannerStatus } from '@/common/constants/scanner-status'
import { scan } from '@/data/scan'

export function resolveStatusMessage(status: ScannerStatus, error: ScannerError | null) {
  if (status === ScannerStatus.ERROR && error) {
    return scan.errors[error]
  }

  return scan.status[status]
}
