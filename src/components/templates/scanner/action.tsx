import { Fragment } from 'react'
import type { ReactNode } from 'react'

import { PillVariant } from '@/common/constants/pill-variant'
import MoonSpinner from '@/components/atoms/moon-spinner'
import PillAction from '@/components/atoms/pill-action'
import ImageUpload from '@/components/molecules/image-upload'
import { scan } from '@/data/scan'

import styles from './styles.module.css'

type Part = { id: string; shown: boolean; node: ReactNode }

type Actions = {
  startLabel: string
  showStart: boolean
  showArchive: boolean
  showUpload: boolean
  showFallback: boolean
  onStart: () => void
  onImageSelect: (file: File) => void
}

function renderShown(parts: Part[]) {
  return parts
    .filter((part) => part.shown)
    .map(({ id, node }) => <Fragment key={id}>{node}</Fragment>)
}

export function resolveOverlayClassName(docked: boolean) {
  return [styles.overlay, docked && styles.docked].filter(Boolean).join(' ')
}

export function renderSpinner(busy: boolean) {
  return renderShown([{ id: 'spinner', shown: busy, node: <MoonSpinner /> }])
}

export function renderHints(showHint: boolean, imageMessage: string) {
  return renderShown([
    { id: 'search', shown: showHint, node: <p className={styles.hint}>{scan.hint}</p> },
    {
      id: 'image',
      shown: imageMessage !== '',
      node: <p className={styles.hint}>{imageMessage}</p>,
    },
  ])
}

export function renderActions({
  startLabel,
  showStart,
  showArchive,
  showUpload,
  showFallback,
  onStart,
  onImageSelect,
}: Actions) {
  return renderShown([
    { id: 'start', shown: showStart, node: <PillAction label={startLabel} onClick={onStart} /> },
    {
      id: 'archive',
      shown: showArchive,
      node: <PillAction label={scan.actions.archive} to="/archive" />,
    },
    {
      id: 'upload',
      shown: showUpload,
      node: <ImageUpload label={scan.actions.upload} onSelect={onImageSelect} />,
    },
    {
      id: 'fallback',
      shown: showFallback,
      node: <PillAction label={scan.actions.fallback} to="/archive" variant={PillVariant.GHOST} />,
    },
  ])
}
