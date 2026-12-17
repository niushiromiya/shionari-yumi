import { useEffect, useState } from 'react'

import { SearchHint } from '@/common/constants/search-hint'
import { ScannerStatus } from '@/common/constants/scanner-status'
import { useArScanner } from '@/components/organisms/ar-scanner/action'
import { scan } from '@/data/scan'

function useSearchHint(active: boolean) {
  const [elapsed, setElapsed] = useState(false)

  useEffect(() => {
    if (!active) {
      return
    }

    const timer = window.setTimeout(() => setElapsed(true), SearchHint.DELAY_MS)
    return () => {
      window.clearTimeout(timer)
      setElapsed(false)
    }
  }, [active])

  return elapsed
}

function resolveStartLabel(status: ScannerStatus) {
  if (status === ScannerStatus.ERROR) {
    return scan.actions.retry
  }

  return scan.actions.start
}

function isDocked(status: ScannerStatus) {
  return (
    status === ScannerStatus.INITIALIZING ||
    status === ScannerStatus.SEARCHING ||
    status === ScannerStatus.DETECTED
  )
}

export function useScanPage() {
  const { containerRef, state, start } = useArScanner()
  const showHint = useSearchHint(state.status === ScannerStatus.SEARCHING)

  return {
    containerRef,
    state,
    docked: isDocked(state.status),
    startLabel: resolveStartLabel(state.status),
    showStart: state.status === ScannerStatus.IDLE || state.status === ScannerStatus.ERROR,
    showArchive: state.detected,
    showFallback: state.status === ScannerStatus.ERROR || showHint,
    showHint,
    onStart: start,
  }
}
