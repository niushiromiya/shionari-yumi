import type { RefObject } from 'react'

import type { ScannerState } from '@/common/models/scanner'
import GlassCard from '@/components/atoms/glass-card'
import ScannerStatusMessage from '@/components/molecules/scanner-status'
import ArScanner from '@/components/organisms/ar-scanner'
import { scan } from '@/data/scan'

import { renderActions, renderHints, renderSpinner, resolveOverlayClassName } from './action'
import styles from './styles.module.css'

type ScannerProps = {
  containerRef: RefObject<HTMLDivElement | null>
  state: ScannerState
  docked: boolean
  startLabel: string
  showStart: boolean
  showArchive: boolean
  showFallback: boolean
  showHint: boolean
  showUpload: boolean
  imageMessage: string
  busy: boolean
  onStart: () => void
  onImageSelect: (file: File) => void
}

export default function Scanner({
  containerRef,
  state,
  docked,
  startLabel,
  showStart,
  showArchive,
  showFallback,
  showHint,
  showUpload,
  imageMessage,
  busy,
  onStart,
  onImageSelect,
}: ScannerProps) {
  const overlayClassName = resolveOverlayClassName(docked)

  return (
    <main className={styles.screen}>
      <ArScanner containerRef={containerRef} />
      <div className={overlayClassName}>
        <GlassCard>
          <div className={styles.panel}>
            {renderSpinner(busy)}
            <ScannerStatusMessage status={state.status} error={state.error} />
            {renderHints(showHint, imageMessage)}
            <div className={styles.actions}>
              {renderActions({
                startLabel,
                showStart,
                showArchive,
                showUpload,
                showFallback,
                onStart,
                onImageSelect,
              })}
            </div>
            <p className={styles.privacy}>{scan.privacy}</p>
          </div>
        </GlassCard>
      </div>
    </main>
  )
}
