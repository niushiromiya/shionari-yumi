import { ScannerEventType } from '@/common/constants/scanner-event-type'
import { ScannerStatus } from '@/common/constants/scanner-status'
import type { ScannerEvent, ScannerState } from '@/common/models/scanner'

export const initialScannerState: ScannerState = {
  status: ScannerStatus.IDLE,
  detected: false,
  error: null,
}

export function scannerReducer(state: ScannerState, event: ScannerEvent): ScannerState {
  switch (event.type) {
    case ScannerEventType.START:
      return { status: ScannerStatus.INITIALIZING, detected: state.detected, error: null }
    case ScannerEventType.READY:
      if (state.status === ScannerStatus.DETECTED) {
        return state
      }
      return { ...state, status: ScannerStatus.SEARCHING }
    case ScannerEventType.FOUND:
      return { status: ScannerStatus.DETECTED, detected: true, error: null }
    case ScannerEventType.LOST:
      return { ...state, status: ScannerStatus.SEARCHING, detected: false }
    case ScannerEventType.FAIL:
      return { status: ScannerStatus.ERROR, detected: false, error: event.error }
  }
}
