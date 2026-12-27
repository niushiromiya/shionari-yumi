import { fitSize } from '@/utils/image-scan'

describe('fitSize', () => {
  it('keeps images that already fit', () => {
    expect(fitSize(800, 600, 1280)).toEqual({ width: 800, height: 600 })
  })

  it('scales the longest side down to the max and keeps the ratio', () => {
    expect(fitSize(2560, 1280, 1280)).toEqual({ width: 1280, height: 640 })
    expect(fitSize(1000, 4000, 1280)).toEqual({ width: 320, height: 1280 })
  })
})
