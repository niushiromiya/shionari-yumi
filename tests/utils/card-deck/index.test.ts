import { wrapIndex, resolveCardPose, resolveSwipe } from '@/utils/card-deck'

describe('wrapIndex', () => {
  it('loops around both ends of the deck', () => {
    expect(wrapIndex(-1, 3)).toBe(2)
    expect(wrapIndex(3, 3)).toBe(0)
    expect(wrapIndex(1, 1)).toBe(0)
  })
})

describe('resolveSwipe', () => {
  it('moves forward on a long pull to the left', () => {
    expect(resolveSwipe(0, 3, -100, 1000, 300)).toBe(1)
  })

  it('moves back on a quick flick to the right', () => {
    expect(resolveSwipe(1, 3, 40, 50, 300)).toBe(0)
  })

  it('stays on a short slow pull', () => {
    expect(resolveSwipe(1, 3, -20, 1000, 300)).toBe(1)
  })

  it('loops from the last card to the first and back', () => {
    expect(resolveSwipe(2, 3, -200, 1000, 300)).toBe(0)
    expect(resolveSwipe(0, 3, 200, 1000, 300)).toBe(2)
  })
})

describe('resolveCardPose', () => {
  it('puts the current card flat on top of the next ones', () => {
    const current = resolveCardPose(0, 0, 3, null)
    const next = resolveCardPose(1, 0, 3, null)

    expect(current).toMatchObject({ x: '0px', y: 0, scale: 1, opacity: 1 })
    expect(next.zIndex).toBeLessThan(current.zIndex)
  })

  it('tucks a passed card under the rest of the pile', () => {
    const passed = resolveCardPose(0, 1, 3, null)
    const next = resolveCardPose(2, 1, 3, null)

    expect(passed).toMatchObject({ x: '0px', y: 24 })
    expect(passed.zIndex).toBeLessThan(next.zIndex)
  })

  it('pulls the last card back over the first one', () => {
    const last = resolveCardPose(2, 0, 3, { dx: 60, width: 300 })

    expect(last.zIndex).toBeGreaterThan(resolveCardPose(0, 0, 3, null).zIndex)
    expect(last.opacity).toBe(1)
  })

  it('follows the finger while dragging', () => {
    expect(resolveCardPose(0, 0, 3, { dx: -60, width: 300 }).x).toBe('-60px')
    expect(resolveCardPose(0, 0, 1, { dx: 60, width: 300 }).x).toBe('15px')
  })
})
