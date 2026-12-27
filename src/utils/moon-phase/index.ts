import { MoonPhase } from '@/common/constants/moon-phase'

function litPath(terminator: number, sweep: number) {
  return `M20 6 A14 14 0 0 1 20 34 A${terminator} 14 0 0 ${sweep} 20 6 Z`
}

export function resolveLitPath(phase: MoonPhase) {
  switch (phase) {
    case MoonPhase.NEW:
      return null
    case MoonPhase.CRESCENT:
      return litPath(9.8, 0)
    case MoonPhase.FIRST_QUARTER:
      return 'M20 6 A14 14 0 0 1 20 34 Z'
    case MoonPhase.GIBBOUS:
      return litPath(7, 1)
    case MoonPhase.FULL:
      return 'M20 6 A14 14 0 0 1 20 34 A14 14 0 0 1 20 6 Z'
  }
}
