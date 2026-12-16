import { useId, useRef } from 'react'
import type { MouseEvent } from 'react'

export function useGuaranteeDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  const open = () => dialogRef.current?.showModal()
  const close = () => dialogRef.current?.close()
  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close()
  }

  return { dialogRef, titleId, open, close, closeOnBackdrop }
}
