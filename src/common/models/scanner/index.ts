import type { ScannerError } from '@/common/constants/scanner-error'
import type { ScannerEventType } from '@/common/constants/scanner-event-type'
import type { ScannerStatus } from '@/common/constants/scanner-status'

export type ScannerState = {
  status: ScannerStatus
  detected: boolean
  error: ScannerError | null
}

export type ScannerEvent =
  | { type: ScannerEventType.START }
  | { type: ScannerEventType.READY }
  | { type: ScannerEventType.FOUND }
  | { type: ScannerEventType.LOST }
  | { type: ScannerEventType.FAIL; error: ScannerError }
