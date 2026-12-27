import { useCallback, useEffect, useReducer, useRef } from 'react'

import { ScannerError } from '@/common/constants/scanner-error'
import { ScannerEventType } from '@/common/constants/scanner-event-type'
import { ScannerTracking } from '@/common/constants/scanner-tracking'
import { initialScannerState, scannerReducer } from '@/utils/scanner-reducer'
import { scannerTargetSrc } from '@/utils/scanner-target'

type MindARInstance = InstanceType<
  typeof import('mind-ar/dist/mindar-image-three.prod.js').MindARThree
>

async function classifyFailure(): Promise<ScannerError> {
  if (!navigator.mediaDevices?.getUserMedia) {
    return ScannerError.UNSUPPORTED
  }

  try {
    const permission = await navigator.permissions.query({ name: 'camera' as PermissionName })
    if (permission.state === 'denied') {
      return ScannerError.PERMISSION_DENIED
    }

    return ScannerError.FAILED
  } catch {
    return ScannerError.FAILED
  }
}

function release(instance: MindARInstance, container: HTMLElement) {
  instance.controller?.stopProcessVideo()

  const stream = instance.video?.srcObject
  if (stream instanceof MediaStream) {
    stream.getTracks().forEach((track) => track.stop())
  }

  instance.video?.remove()
  instance.renderer.dispose()
  container.replaceChildren()
}

export function useArScanner(targetSrc: string = scannerTargetSrc) {
  const containerRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<MindARInstance | null>(null)
  const sessionRef = useRef(0)
  const [state, dispatch] = useReducer(scannerReducer, initialScannerState)

  const stop = useCallback(() => {
    sessionRef.current += 1
    const instance = instanceRef.current
    const container = containerRef.current
    instanceRef.current = null

    if (instance && container) {
      release(instance, container)
    }
  }, [])

  const start = useCallback(async () => {
    const container = containerRef.current
    if (!container || instanceRef.current) {
      return
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      dispatch({ type: ScannerEventType.FAIL, error: ScannerError.UNSUPPORTED })
      return
    }

    sessionRef.current += 1
    const session = sessionRef.current
    dispatch({ type: ScannerEventType.START })

    try {
      const { MindARThree } = await import('mind-ar/dist/mindar-image-three.prod.js')
      if (session !== sessionRef.current) {
        return
      }

      const instance = new MindARThree({
        container,
        imageTargetSrc: targetSrc,
        maxTrack: ScannerTracking.MAX_TRACK,
        uiLoading: 'no',
        uiScanning: 'no',
        uiError: 'no',
      })
      const anchor = instance.addAnchor(ScannerTracking.ANCHOR_INDEX)
      anchor.onTargetFound = () => dispatch({ type: ScannerEventType.FOUND })
      anchor.onTargetLost = () => dispatch({ type: ScannerEventType.LOST })
      instanceRef.current = instance

      await instance.start()
      if (session !== sessionRef.current) {
        return
      }

      dispatch({ type: ScannerEventType.READY })
    } catch {
      if (session !== sessionRef.current) {
        return
      }

      stop()
      dispatch({ type: ScannerEventType.FAIL, error: await classifyFailure() })
    }
  }, [stop, targetSrc])

  useEffect(() => stop, [stop])

  return { containerRef, state, start, stop }
}
