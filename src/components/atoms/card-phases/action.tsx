import { Fragment } from 'react'

import Furigana from '@/components/atoms/furigana'
import LunarIcon from '@/components/atoms/lunar-icon'

import styles from './styles.module.css'

import type { PhasesContent } from '@/common/models/archive'

export function resolvePhases(phases: PhasesContent['phases']) {
  return phases.map((entry) => ({ id: entry.name, ...entry }))
}

export function renderPhases(phases: PhasesContent['phases']) {
  return resolvePhases(phases).map(({ id, phase, term, name, description }) => (
    <Fragment key={id}>
      <LunarIcon phase={phase} className={styles.moon} />
      <div>
        <p>
          <span className={styles.term}>
            <Furigana glyphs={term} />
          </span>{' '}
          <span className={styles.name}>{name}</span>
        </p>
        <p>{description}</p>
      </div>
    </Fragment>
  ))
}
