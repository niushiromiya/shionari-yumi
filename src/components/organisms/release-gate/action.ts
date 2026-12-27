import { useEffect, useState } from 'react'

import { GatePhase } from '@/common/constants/gate-phase'
import { Processing } from '@/common/constants/processing'
import { Release } from '@/common/constants/release'
import { resolveRemaining } from '@/utils/countdown'

const opensAt = Date.parse(import.meta.env.VITE_OPENS_AT || Release.OPENS_AT)

function readRemaining() {
  return resolveRemaining(Date.now(), opensAt)
}

function resolveInitialPhase() {
  if (readRemaining().done) {
    return GatePhase.OPEN
  }

  return GatePhase.LOCKED
}

export function useReleaseGate() {
  const [phase, setPhase] = useState(resolveInitialPhase)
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

    const timer = window.setTimeout(() => setPhase(GatePhase.OPEN), Processing.DURATION_MS)
    return () => window.clearTimeout(timer)
  }, [phase])

  return { phase, remaining }
}
