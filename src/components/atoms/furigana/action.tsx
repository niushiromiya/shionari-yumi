import styles from './styles.module.css'

import type { NameGlyph } from '@/common/models/archive'

export function resolveGlyphs(glyphs: NameGlyph[]) {
  return glyphs.map((glyph) => ({ id: glyph.text, ...glyph }))
}

export function renderGlyphs(glyphs: NameGlyph[]) {
  return resolveGlyphs(glyphs).map(({ id, text, ruby, accent, faded }) => (
    <ruby key={id} className={styles.glyph} data-accent={accent} data-faded={faded}>
      {text}
      <rt>{ruby}</rt>
    </ruby>
  ))
}
