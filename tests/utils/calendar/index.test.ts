import { buildMonthWeeks } from '@/utils/calendar'

describe('buildMonthWeeks', () => {
  it('starts December 2026 on a Tuesday and ends on a Thursday', () => {
    const weeks = buildMonthWeeks(2026, 12)

    expect(weeks).toHaveLength(5)
    expect(weeks[0]).toEqual([null, null, 1, 2, 3, 4, 5])
    expect(weeks[4]).toEqual([27, 28, 29, 30, 31, null, null])
  })
})
