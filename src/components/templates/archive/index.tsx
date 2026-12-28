import type { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import type { ArchiveStep } from '@/common/constants/archive-step'
import type { ActiveSheet, Archive as ArchiveContent } from '@/common/models/archive'
import NightSky from '@/components/molecules/night-sky'
import CardSheet from '@/components/organisms/card-sheet'
import MoonMenu from '@/components/organisms/moon-menu'

import { moon, renderTitleWords, useArchiveTemplate } from './action'
import styles from './styles.module.css'

type ArchiveProps = {
  content: ArchiveContent
  step: ArchiveStep
  sheet: ActiveSheet | null
  sheetOpen: boolean
  revealing: boolean
  onStep: (step: ArchiveStep) => void
  onOpen: (id: ArchiveMenuId) => void
  onClose: () => void
}

export default function Archive({
  content,
  step,
  sheet,
  sheetOpen,
  revealing,
  onStep,
  onOpen,
  onClose,
}: ArchiveProps) {
  const { brand, menus } = content
  const { gestures, intro, screenStyle, onShowIntro, onShowMenu } = useArchiveTemplate(
    step,
    sheetOpen,
    menus.length,
    onStep,
    revealing,
  )

  return (
    <main
      className={styles.screen}
      data-step={step}
      data-sheet={sheetOpen}
      style={screenStyle}
      {...gestures}
    >
      <div className={styles.veil} data-reveal="veil" aria-hidden="true" />
      <NightSky step={step} />
      <div className={styles.column}>
        <div className={styles.stage} inert={sheetOpen}>
          <svg className={styles.hero} viewBox="0 0 200 200" aria-hidden="true" data-reveal="moon">
            <path d={moon.disc} data-moon="disc" className={styles.heroDisc} />
            <path d={moon.half} data-moon="half" fill="#e6eefc" />
            <path d={moon.string} data-moon="string" className={styles.heroString} />
          </svg>

          <header className={styles.brand} inert={!intro}>
            <p className={styles.kanji} lang="ja" data-reveal="line">
              {brand.kanji}
            </p>
            <h1 data-reveal="line">{brand.title}</h1>
            <p className={styles.caption} data-reveal="line">
              {brand.caption}
            </p>
            <p className={styles.dedication} data-reveal="line">
              {brand.dedication}
            </p>
          </header>

          <div className={styles.shortBrand} aria-hidden="true">
            <p className={styles.shortTitle}>{renderTitleWords(brand.shortTitle)}</p>
            <p className={styles.shortCaption}>{brand.dedication}</p>
          </div>

          <MoonMenu menus={menus} hidden={intro} onOpen={onOpen} />

          <button
            type="button"
            className={`${styles.chevron} ${styles.up}`}
            aria-label="Kembali ke layar depan"
            inert={intro}
            onClick={onShowIntro}
          >
            <span />
          </button>
          <button
            type="button"
            className={`${styles.chevron} ${styles.down}`}
            aria-label="Buka menu"
            data-reveal="after"
            inert={!intro}
            onClick={onShowMenu}
          >
            <span />
          </button>
        </div>
        <CardSheet sheet={sheet} open={sheetOpen} onClose={onClose} />
      </div>
    </main>
  )
}
