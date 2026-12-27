import { GatePhase } from '@/common/constants/gate-phase'

const key = 'yumi-unboxed'

export function hasUnboxed() {
  try {
    return window.localStorage.getItem(key) === 'true'
  } catch {
    return false
  }
}

export function rememberUnboxed() {
  try {
    window.localStorage.setItem(key, 'true')
  } catch {
    console.warn('unboxing state is not saved')
  }
}

export function resolveArrivalPhase(unbox: boolean, unboxed: boolean) {
  if (unbox && !unboxed) {
    return GatePhase.ARRIVED
  }

  return GatePhase.OPEN
}
