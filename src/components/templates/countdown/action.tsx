import { release } from '@/data/release'
import type { Remaining } from '@/utils/countdown'

export function renderUnits({ days, hours, minutes, seconds }: Remaining) {
  const values = { days, hours, minutes, seconds }
  const keys = Object.keys(values) as (keyof typeof values)[]

  return keys.map((key) => (
    <li key={key}>
      <strong>{String(values[key]).padStart(2, '0')}</strong>
      <span>{release.units[key]}</span>
    </li>
  ))
}
