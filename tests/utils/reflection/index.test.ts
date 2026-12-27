import { resolveMoonPaths } from '@/utils/reflection'

describe('resolveMoonPaths', () => {
  it('ends on the whole, still moon', () => {
    expect(resolveMoonPaths(1).disc.startsWith('M100.00 20.00L')).toBe(true)
    expect(resolveMoonPaths(1).string.startsWith('M100.00 194.')).toBe(true)
  })

  it('ripples before it settles', () => {
    expect(resolveMoonPaths(0).disc).not.toBe(resolveMoonPaths(1).disc)
  })
})
