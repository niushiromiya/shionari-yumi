import { createMeteor, createStars } from '@/utils/sky'

describe('createStars', () => {
  it('returns the same sky every time', () => {
    expect(createStars(5)).toEqual(createStars(5))
    expect(createStars(5)).toHaveLength(5)
  })
})

describe('createMeteor', () => {
  it('flies downward in either direction', () => {
    expect(createMeteor(() => 0).angle).toBe(20)
    expect(createMeteor(() => 0.9).angle).toBeGreaterThan(90)
  })
})
