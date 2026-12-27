import { useRef } from 'react'
import type { ChangeEvent } from 'react'

export function useImageUpload(onSelect: (file: File) => void) {
  const inputRef = useRef<HTMLInputElement>(null)

  function open() {
    inputRef.current?.click()
  }

  function change(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (file) {
      onSelect(file)
    }
  }

  return { inputRef, open, change }
}
