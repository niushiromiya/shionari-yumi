import styles from './styles.module.css'

import type { CSSProperties } from 'react'

import type { NameGlyph } from '@/common/models/archive'

export function resolveNameGlyphs(glyphs: NameGlyph[]) {
  return glyphs.map(({ text, accent, splitAt }) => ({
    id: text,
    text,
    accent,
    split: splitAt !== undefined,
    style: { '--split': `${splitAt}em` } as CSSProperties,
  }))
}

export function renderNameGlyphs(glyphs: NameGlyph[]) {
  return resolveNameGlyphs(glyphs).map(({ id, text, accent, split, style }) => (
    <span key={id} className={styles.glyph} data-accent={accent} data-split={split} style={style}>
      {text}
    </span>
  ))
}
