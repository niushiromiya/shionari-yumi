import { useEffect, useState } from 'react'

import { ImageScanStatus } from '@/common/constants/image-scan-status'
import { SearchHint } from '@/common/constants/search-hint'
import { ScannerStatus } from '@/common/constants/scanner-status'
import type { ScannerState } from '@/common/models/scanner'
import { useArScanner } from '@/components/organisms/ar-scanner/action'
import { scan } from '@/data/scan'
import { matchImage } from '@/utils/image-scan'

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

function isStartable(status: ScannerStatus) {
  return status === ScannerStatus.IDLE || status === ScannerStatus.ERROR
}

function resolveDisplayState(state: ScannerState, matched: boolean): ScannerState {
  if (matched) {
    return { status: ScannerStatus.DETECTED, detected: true, error: null }
  }

  return state
}

function isDocked(status: ScannerStatus) {
  return (
    status === ScannerStatus.INITIALIZING ||
    status === ScannerStatus.SEARCHING ||
    status === ScannerStatus.DETECTED
  )
}

function isBusy(status: ScannerStatus, imageStatus: ImageScanStatus) {
  return status === ScannerStatus.INITIALIZING || imageStatus === ImageScanStatus.SCANNING
}

function resolveImageMessage(status: ImageScanStatus) {
  switch (status) {
    case ImageScanStatus.SCANNING:
      return scan.image.scanning
    case ImageScanStatus.MATCHED:
      return ''
    case ImageScanStatus.NOT_FOUND:
      return scan.image.notFound
    case ImageScanStatus.ERROR:
      return scan.image.error
    case ImageScanStatus.IDLE:
      return ''
  }
}

function useImageScan() {
  const [status, setStatus] = useState(ImageScanStatus.IDLE)

  async function select(file: File) {
    setStatus(ImageScanStatus.SCANNING)

    try {
      const matched = await matchImage(file)
      if (matched) {
        setStatus(ImageScanStatus.MATCHED)
        return
      }

      setStatus(ImageScanStatus.NOT_FOUND)
    } catch {
      setStatus(ImageScanStatus.ERROR)
    }
  }

  return { status, select }
}

export function useScanPage() {
  const { containerRef, state, start } = useArScanner()
  const image = useImageScan()
  const showHint = useSearchHint(state.status === ScannerStatus.SEARCHING)
  const matched = image.status === ImageScanStatus.MATCHED
  const startable = isStartable(state.status) && !matched

  return {
    containerRef,
    state: resolveDisplayState(state, matched),
    docked: isDocked(state.status),
    startLabel: resolveStartLabel(state.status),
    showStart: startable,
    showArchive: state.detected || matched,
    showFallback: !matched && (state.status === ScannerStatus.ERROR || showHint),
    showHint,
    showUpload: startable && image.status !== ImageScanStatus.SCANNING,
    imageMessage: resolveImageMessage(image.status),
    busy: isBusy(state.status, image.status),
    onStart: start,
    onImageSelect: image.select,
  }
}
