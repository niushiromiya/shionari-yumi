import type { RefObject } from 'react'

import { PillVariant } from '@/common/constants/pill-variant'
import type { ScannerState } from '@/common/models/scanner'
import GlassCard from '@/components/atoms/glass-card'
import PillAction from '@/components/atoms/pill-action'
import ScannerStatusMessage from '@/components/molecules/scanner-status'
import ArScanner from '@/components/organisms/ar-scanner'
import { scan } from '@/data/scan'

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
  onStart: () => void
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
  onStart,
}: ScannerProps) {
  const overlayClassName = [styles.overlay, docked && styles.docked].filter(Boolean).join(' ')

  return (
    <main className={styles.screen}>
      <ArScanner containerRef={containerRef} />
      <div className={overlayClassName}>
        <GlassCard>
          <div className={styles.panel}>
            <ScannerStatusMessage status={state.status} error={state.error} />
            {showHint && <p className={styles.hint}>{scan.hint}</p>}
            <div className={styles.actions}>
              {showStart && <PillAction label={startLabel} onClick={onStart} />}
              {showArchive && <PillAction label={scan.actions.archive} to="/archive" />}
              {showFallback && (
                <PillAction
                  label={scan.actions.fallback}
                  to="/archive"
                  variant={PillVariant.GHOST}
                />
              )}
            </div>
            <p className={styles.privacy}>{scan.privacy}</p>
          </div>
        </GlassCard>
      </div>
    </main>
  )
}
