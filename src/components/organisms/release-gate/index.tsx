import type { ReactNode } from 'react'

import { renderGate, useReleaseGate } from './action'

type ReleaseGateProps = {
  children: ReactNode
  deliver?: boolean
}

export default function ReleaseGate({ children, deliver = false }: ReleaseGateProps) {
  const gate = useReleaseGate(deliver)

  return renderGate(gate, children)
}
