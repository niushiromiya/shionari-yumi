import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { GatePhase } from '@/common/constants/gate-phase'
import { Processing } from '@/common/constants/processing'
import { Release } from '@/common/constants/release'
import Countdown from '@/components/templates/countdown'
import OrderProcessing from '@/components/templates/order-processing'
import { release } from '@/data/release'
import { resolveRemaining } from '@/utils/countdown'

const opensAt = Date.parse(import.meta.env.VITE_OPENS_AT || Release.OPENS_AT)

function readRemaining() {
  return resolveRemaining(Date.now(), opensAt)
}

function resolveInitialPhase(deliver: boolean) {
  if (!readRemaining().done) {
    return GatePhase.LOCKED
  }

  if (deliver) {
    return GatePhase.DELIVERING
  }

  return GatePhase.OPEN
}

export function useReleaseGate(deliver: boolean) {
  const [phase, setPhase] = useState(() => resolveInitialPhase(deliver))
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

export function renderGate(
  { phase, remaining }: ReturnType<typeof useReleaseGate>,
  children: ReactNode,
) {
  switch (phase) {
    case GatePhase.LOCKED:
      return <Countdown remaining={remaining} />
    case GatePhase.DELIVERING:
      return <OrderProcessing label={release.delivering} />
    case GatePhase.OPEN:
      return children
  }
}
