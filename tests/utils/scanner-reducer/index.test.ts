import { ScannerError } from '@/common/constants/scanner-error'
import { ScannerEventType } from '@/common/constants/scanner-event-type'
import { ScannerStatus } from '@/common/constants/scanner-status'
import type { ScannerEvent, ScannerState } from '@/common/models/scanner'
import { initialScannerState, scannerReducer } from '@/utils/scanner-reducer'

function run(events: ScannerEvent[], from: ScannerState = initialScannerState) {
  return events.reduce(scannerReducer, from)
}

describe('scannerReducer', () => {
  it('starts idle', () => {
    expect(initialScannerState).toEqual({
      status: ScannerStatus.IDLE,
      detected: false,
      error: null,
    })
  })

  it('moves from idle to searching through initializing', () => {
    const initializing = run([{ type: ScannerEventType.START }])
    expect(initializing.status).toBe(ScannerStatus.INITIALIZING)

    const searching = run([{ type: ScannerEventType.READY }], initializing)
    expect(searching.status).toBe(ScannerStatus.SEARCHING)
  })

  it('marks the target as detected when found', () => {
    const state = run([
      { type: ScannerEventType.START },
      { type: ScannerEventType.READY },
      { type: ScannerEventType.FOUND },
    ])

    expect(state).toEqual({ status: ScannerStatus.DETECTED, detected: true, error: null })
  })

  it('keeps detected latched after the target is lost', () => {
    const state = run([
      { type: ScannerEventType.START },
      { type: ScannerEventType.READY },
      { type: ScannerEventType.FOUND },
      { type: ScannerEventType.LOST },
    ])

    expect(state.status).toBe(ScannerStatus.SEARCHING)
    expect(state.detected).toBe(true)
  })

  it('keeps detected when ready arrives after a detection', () => {
    const state = run([
      { type: ScannerEventType.START },
      { type: ScannerEventType.FOUND },
      { type: ScannerEventType.READY },
    ])

    expect(state.status).toBe(ScannerStatus.DETECTED)
    expect(state.detected).toBe(true)
  })

  it('records the failure reason', () => {
    const state = run([
      { type: ScannerEventType.START },
      { type: ScannerEventType.FAIL, error: ScannerError.PERMISSION_DENIED },
    ])

    expect(state).toEqual({
      status: ScannerStatus.ERROR,
      detected: false,
      error: ScannerError.PERMISSION_DENIED,
    })
  })

  it('keeps detected latched when an error happens after detection', () => {
    const state = run([
      { type: ScannerEventType.START },
      { type: ScannerEventType.FOUND },
      { type: ScannerEventType.FAIL, error: ScannerError.FAILED },
    ])

    expect(state.status).toBe(ScannerStatus.ERROR)
    expect(state.detected).toBe(true)
  })

  it('can restart after an error and clears the error', () => {
    const failed = run([
      { type: ScannerEventType.START },
      { type: ScannerEventType.FAIL, error: ScannerError.FAILED },
    ])
    const restarted = run([{ type: ScannerEventType.START }], failed)

    expect(restarted).toEqual({ status: ScannerStatus.INITIALIZING, detected: false, error: null })
  })
})
