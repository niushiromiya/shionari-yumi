import type { ReactNode } from 'react'

import { GatePhase } from '@/common/constants/gate-phase'
import Countdown from '@/components/templates/countdown'
import ParcelArrival from '@/components/templates/parcel-arrival'
import OrderProcessing from '@/components/templates/order-processing'
import { release } from '@/data/release'

import { useReleaseGate } from './action'

type ReleaseGateProps = {
  children: ReactNode
  unbox?: boolean
}

export default function ReleaseGate({ children, unbox = false }: ReleaseGateProps) {
  const { phase, remaining, onUnboxed } = useReleaseGate(unbox)

  switch (phase) {
    case GatePhase.LOCKED:
      return <Countdown remaining={remaining} />
    case GatePhase.DELIVERING:
      return <OrderProcessing label={release.delivering} />
    case GatePhase.ARRIVED:
      return <ParcelArrival onOpened={onUnboxed} />
    case GatePhase.OPEN:
      return children
  }
}
