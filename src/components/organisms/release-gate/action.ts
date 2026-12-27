import { useEffect, useState } from 'react'

import { GatePhase } from '@/common/constants/gate-phase'
import { Processing } from '@/common/constants/processing'
import { Release } from '@/common/constants/release'
import { resolveRemaining } from '@/utils/countdown'
import { hasUnboxed, rememberUnboxed, resolveArrivalPhase } from '@/utils/unboxing'

const opensAt = Date.parse(import.meta.env.VITE_OPENS_AT || Release.OPENS_AT)

function readRemaining() {
  return resolveRemaining(Date.now(), opensAt)
}

function resolveInitialPhase(unbox: boolean) {
  if (!readRemaining().done) {
    return GatePhase.LOCKED
  }

  if (unbox && !hasUnboxed()) {
    return GatePhase.DELIVERING
  }

  return GatePhase.OPEN
}

export function useReleaseGate(unbox: boolean) {
  const [phase, setPhase] = useState(() => resolveInitialPhase(unbox))
  const [remaining, setRemaining] = useState(readRemaining)

  useEffect(() => {
    if (phase !== GatePhase.LOCKED) {
      return
    }

    const timer = window.setInterval(() => setRemaining(readRemaining()), Release.TICK_MS / 4)
    return () => window.clearInterval(timer)
  }, [phase])

  useEffect(() => {
    if (phase !== GatePhase.LOCKED || !remaining.done) {
      return
    }

    const timer = window.setTimeout(() => setPhase(GatePhase.DELIVERING), Release.TICK_MS)
    return () => window.clearTimeout(timer)
  }, [phase, remaining.done])

  useEffect(() => {
    if (phase !== GatePhase.DELIVERING) {
      return
    }

    const timer = window.setTimeout(
      () => setPhase(resolveArrivalPhase(unbox, hasUnboxed())),
      Processing.DURATION_MS,
    )
    return () => window.clearTimeout(timer)
  }, [phase, unbox])

  function onUnboxed() {
    rememberUnboxed()
    setPhase(GatePhase.OPEN)
  }

  return { phase, remaining, onUnboxed }
}
