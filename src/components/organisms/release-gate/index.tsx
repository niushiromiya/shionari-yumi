import type { ReactNode } from 'react'

import { GatePhase } from '@/common/constants/gate-phase'
import Countdown from '@/components/templates/countdown'
import OrderProcessing from '@/components/templates/order-processing'
import { release } from '@/data/release'

import { useReleaseGate } from './action'

type ReleaseGateProps = {
  children: ReactNode
  deliver?: boolean
}

export default function ReleaseGate({ children, deliver = false }: ReleaseGateProps) {
  const { phase, remaining } = useReleaseGate(deliver)

  switch (phase) {
    case GatePhase.LOCKED:
      return <Countdown remaining={remaining} />
    case GatePhase.DELIVERING:
      return <OrderProcessing label={release.delivering} />
    case GatePhase.OPEN:
      return children
  }
}
