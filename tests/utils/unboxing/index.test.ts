import { GatePhase } from '@/common/constants/gate-phase'
import { resolveArrivalPhase } from '@/utils/unboxing'

describe('resolveArrivalPhase', () => {
  it('shows the parcel once, only where unboxing is asked for', () => {
    expect(resolveArrivalPhase(true, false)).toBe(GatePhase.ARRIVED)
    expect(resolveArrivalPhase(true, true)).toBe(GatePhase.OPEN)
    expect(resolveArrivalPhase(false, false)).toBe(GatePhase.OPEN)
  })
})
