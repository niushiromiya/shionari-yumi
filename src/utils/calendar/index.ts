const WEEK_LENGTH = 7

export function buildMonthWeeks(year: number, month: number) {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay()
  const length = new Date(Date.UTC(year, month, 0)).getUTCDate()
  const weeks = Math.ceil((first + length) / WEEK_LENGTH)

  return Array.from({ length: weeks }, (_, week) =>
    Array.from({ length: WEEK_LENGTH }, (_, weekday) => {
      const day = week * WEEK_LENGTH + weekday - first + 1

      if (day < 1 || day > length) {
        return null
      }

      return day
    }),
  )
}
