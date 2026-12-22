import { clampIndex, resolveCardPose, resolveSwipe } from '@/utils/card-deck'

describe('clampIndex', () => {
  it('stays inside the deck', () => {
    expect(clampIndex(-1, 3)).toBe(0)
    expect(clampIndex(3, 3)).toBe(2)
    expect(clampIndex(0, 1)).toBe(0)
  })
})

describe('resolveSwipe', () => {
  it('moves forward on a long pull to the left', () => {
    expect(resolveSwipe(0, 3, -100, 1000, 300)).toBe(1)
  })

  it('moves back on a quick flick to the right', () => {
    expect(resolveSwipe(1, 3, 40, 50, 300)).toBe(0)
  })

  it('stays on a short slow pull and at the last card', () => {
    expect(resolveSwipe(1, 3, -20, 1000, 300)).toBe(1)
    expect(resolveSwipe(2, 3, -200, 1000, 300)).toBe(2)
  })
})

describe('resolveCardPose', () => {
  it('puts the current card flat on top of the next ones', () => {
    const current = resolveCardPose(0, 0, null)
    const next = resolveCardPose(1, 0, null)

    expect(current).toMatchObject({ x: '0px', y: 0, scale: 1, opacity: 1 })
    expect(next.zIndex).toBeLessThan(current.zIndex)
  })

  it('hides a card that has been pulled away', () => {
    expect(resolveCardPose(0, 1, null)).toMatchObject({ x: '-130%', opacity: 0 })
  })

  it('follows the finger while dragging', () => {
    expect(resolveCardPose(0, 0, { dx: -60, width: 300 }).x).toBe('-60px')
    expect(resolveCardPose(0, 0, { dx: 60, width: 300 }).x).toBe('15px')
  })
})
