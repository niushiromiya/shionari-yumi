import { scannerTargetSrc } from '@/utils/scanner-target'

describe('scannerTargetSrc', () => {
  it('points to the postcard target under the base path', () => {
    expect(scannerTargetSrc).toBe(`${import.meta.env.BASE_URL}targets/postcard.mind`)
  })
})
