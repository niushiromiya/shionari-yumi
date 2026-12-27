import type { CardCalendarBlock } from '@/common/models/archive'
import TriviaShell from '@/components/atoms/trivia-shell'

import { renderNotes, renderWeekdays, renderWeeks, useCalendar } from './action'
import styles from './styles.module.css'

export default function CardCalendar(props: CardCalendarBlock) {
  const { note, sources } = props
  const { title, weeks, stories, times, atStart, atEnd, onPrevious, onNext } = useCalendar(props)

  return (
    <TriviaShell sources={sources} note={note}>
      <div>
        <div className={styles.head}>
          <button
            type="button"
            aria-label="Bulan sebelumnya"
            disabled={atStart}
            onClick={onPrevious}
          >
            ‹
          </button>
          <h3 aria-live="polite">{title}</h3>
          <button type="button" aria-label="Bulan berikutnya" disabled={atEnd} onClick={onNext}>
            ›
          </button>
        </div>
        <table className={styles.calendar}>
          <thead>
            <tr>{renderWeekdays()}</tr>
          </thead>
          <tbody>{renderWeeks(weeks)}</tbody>
        </table>
        <div className={styles.notes}>
          {renderNotes(stories)}
          {renderNotes(times)}
        </div>
      </div>
    </TriviaShell>
  )
}
