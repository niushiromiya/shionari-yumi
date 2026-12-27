import { MoonPhase } from '@/common/constants/moon-phase'
import { resolveLitPath } from '@/utils/moon-phase'

describe('resolveLitPath', () => {
  it('leaves the new moon unlit', () => {
    expect(resolveLitPath(MoonPhase.NEW)).toBeNull()
  })

  it('draws a different shape for every other phase', () => {
    const paths = Object.values(MoonPhase).map(resolveLitPath).filter(Boolean)

    expect(new Set(paths).size).toBe(4)
  })
})
