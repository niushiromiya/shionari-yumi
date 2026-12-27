import { useEffect, useRef, useState } from 'react'

import type { Opening } from '@/common/constants/opening'
import { prefersReducedMotion } from '@/utils/motion'

export function useOpening(onOpened: () => void, duration: Opening) {
  const [opening, setOpening] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function open() {
    if (opening) {
      return
    }

    if (prefersReducedMotion()) {
      onOpened()
      return
    }

    setOpening(true)
    timer.current = window.setTimeout(onOpened, duration)
  }

  return { opening, open }
}
