import { Fragment } from 'react'

import { SymbolVisual } from '@/common/constants/symbol-visual'
import type { SymbolArt, SymbolContent, TriviaSource } from '@/common/models/archive'
import StarMap from '@/components/atoms/star-map'
import { resolveAssetSrc } from '@/utils/asset'

import styles from './styles.module.css'

export function renderArt(art: SymbolArt) {
  switch (art.type) {
    case SymbolVisual.PHOTO:
      return (
        <div className={styles.circle}>
          <img src={resolveAssetSrc(art.src)} alt={art.alt} draggable={false} />
        </div>
      )
    case SymbolVisual.STAR_MAP:
      return (
        <div className={styles.circle}>
          <StarMap />
        </div>
      )
    case SymbolVisual.COLOR:
      return <div className={styles.circle} style={{ background: art.hex }} />
  }
}

export function renderJapanese({ text, reading }: SymbolContent['japanese']) {
  if (!reading) {
    return (
      <p className={`${styles.japanese} ${styles.kana}`} lang="ja">
        {text}
      </p>
    )
  }

  return (
    <p className={styles.japanese} lang="ja">
      <ruby>
        {text}
        <rt>{reading}</rt>
      </ruby>
    </p>
  )
}

export function renderTerm(value: string, italic?: boolean) {
  if (italic) {
    return <em>{value}</em>
  }

  return value
}

export function renderLatin(latin?: string, italic?: boolean) {
  if (!latin) {
    return null
  }

  return <p className={styles.latin}>{renderTerm(latin, italic)}</p>
}

function renderLink({ label, href }: TriviaSource) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {label}
    </a>
  )
}

export function renderSources(sources: TriviaSource[]) {
  return sources.map((source, index) => (
    <Fragment key={source.href}>
      {index > 0 && ', '}
      {renderLink(source)}
    </Fragment>
  ))
}

export function renderCredit(credit?: TriviaSource) {
  if (!credit) {
    return null
  }

  return (
    <>
      <br />
      Foto: {renderLink(credit)}
    </>
  )
}
