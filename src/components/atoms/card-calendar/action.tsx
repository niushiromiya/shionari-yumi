import LunarIcon from '@/components/atoms/lunar-icon'

import styles from './styles.module.css'

import { useState } from 'react'

import { LunarPhase } from '@/common/constants/lunar-phase'
import type { CalendarContent } from '@/common/models/archive'
import { buildMonthWeeks } from '@/utils/calendar'

export const weekdays = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

const monthNames = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

const WEEKS_SHOWN = 6

function listMoments({ months }: CalendarContent, month: number) {
  const { lastQuarter, firstQuarter } = months[month - 1]
  const last = lastQuarter.map((moment) => ({
    ...moment,
    name: 'Kagen',
    phase: LunarPhase.LAST_QUARTER,
  }))
  const first = firstQuarter.map((moment) => ({
    ...moment,
    name: 'Jōgen',
    phase: LunarPhase.FIRST_QUARTER,
  }))

  return [...last, ...first].sort((a, b) => a.day - b.day)
}

export function resolveMonth(content: CalendarContent, month: number) {
  const { year, highlight } = content
  const moments = listMoments(content, month)
  const weeks = buildMonthWeeks(year, month)
  const highlighted = [highlight].filter((entry) => entry.month === month)

  return {
    title: `${monthNames[month - 1]} ${year}`,
    weeks: Array.from({ length: WEEKS_SHOWN }, (_, index) => ({
      id: index,
      days: weekdays.map((weekday, position) => {
        const day = weeks[index]?.[position]

        return {
          id: weekday,
          day,
          moment: moments.find((entry) => entry.day === day),
          label: highlighted.find((entry) => entry.day === day)?.label,
        }
      }),
    })),
    stories: highlighted.map(({ story }) => ({ id: story, text: story })),
    times: moments
      .filter(() => highlighted.length === 0)
      .map(({ day, name, time }) => ({
        id: day,
        text: `${day} ${monthNames[month - 1]}, ${name}, pukul ${time}`,
      })),
  }
}

export function useCalendar(content: CalendarContent) {
  const [month, setMonth] = useState(content.initialMonth)

  return {
    ...resolveMonth(content, month),
    atStart: month === 1,
    atEnd: month === content.months.length,
    onPrevious: () => setMonth((value) => value - 1),
    onNext: () => setMonth((value) => value + 1),
  }
}

type Month = ReturnType<typeof resolveMonth>

export function renderWeekdays() {
  return weekdays.map((weekday) => (
    <th key={weekday} scope="col">
      {weekday}
    </th>
  ))
}

function renderDays(days: Month['weeks'][number]['days']) {
  return days.map(({ id, day, moment, label }) => (
    <td key={id} data-quarter={Boolean(moment)} data-marked={Boolean(label)} title={label}>
      {day}
      {moment && <LunarIcon phase={moment.phase} label={moment.name} className={styles.phase} />}
      {label && <span className={styles.dot} role="img" aria-label={label} />}
    </td>
  ))
}

export function renderWeeks(weeks: Month['weeks']) {
  return weeks.map((week) => <tr key={week.id}>{renderDays(week.days)}</tr>)
}

export function renderNotes(notes: (Month['stories'] | Month['times'])[number][]) {
  return notes.map(({ id, text }) => <p key={id}>{text}</p>)
}
