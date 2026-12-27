import { resolveMonth } from '@/components/atoms/card-calendar/action'

const empty = { lastQuarter: [], firstQuarter: [] }

const content = {
  year: 2026,
  initialMonth: 12,
  months: [
    { lastQuarter: [{ day: 11, time: '00.48' }], firstQuarter: [{ day: 26, time: '13.47' }] },
    ...Array.from({ length: 10 }, () => empty),
    { lastQuarter: [{ day: 1, time: '15.09' }], firstQuarter: [] },
  ],
  highlight: { month: 12, day: 28, label: 'ulang tahun', story: 'cerita' },
  note: '',
  sources: [],
}

describe('resolveMonth', () => {
  it('lists the moon times outside the highlighted month', () => {
    const month = resolveMonth(content, 1)

    expect(month.title).toBe('Januari 2026')
    expect(month.stories).toEqual([])
    expect(month.times.map(({ text }) => text)).toEqual([
      '11 Januari, Kagen, pukul 00.48',
      '26 Januari, Jōgen, pukul 13.47',
    ])
  })

  it('tells the story in the highlighted month and keeps six weeks', () => {
    const month = resolveMonth(content, 12)

    expect(month.weeks).toHaveLength(6)
    expect(month.stories.map(({ text }) => text)).toEqual(['cerita'])
    expect(month.times).toEqual([])
  })
})
