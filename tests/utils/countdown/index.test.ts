import { Release } from '@/common/constants/release'
import { resolveRemaining } from '@/utils/countdown'

const opensAt = Date.parse(Release.OPENS_AT)

describe('resolveRemaining', () => {
  it('opens at midnight in Jakarta', () => {
    expect(opensAt).toBe(Date.parse('2026-12-27T17:00:00Z'))
  })

  it('splits the time left into units', () => {
    const now = opensAt - (((1 * 24 + 2) * 60 + 3) * 60 + 4) * 1000

    expect(resolveRemaining(now, opensAt)).toEqual({
      days: 1,
      hours: 2,
      minutes: 3,
      seconds: 4,
      done: false,
    })
  })

  it('stays locked until the last millisecond', () => {
    expect(resolveRemaining(opensAt - 1, opensAt).done).toBe(false)
    expect(resolveRemaining(opensAt, opensAt).done).toBe(true)
    expect(resolveRemaining(opensAt + 5000, opensAt).seconds).toBe(0)
  })
})
