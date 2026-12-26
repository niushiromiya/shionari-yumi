import type { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import type { ArchiveStep } from '@/common/constants/archive-step'
import type { ActiveSheet, Archive as ArchiveContent } from '@/common/models/archive'
import NightSky from '@/components/molecules/night-sky'
import CardSheet from '@/components/organisms/card-sheet'
import MoonMenu from '@/components/organisms/moon-menu'

import { useArchiveTemplate } from './action'
import styles from './styles.module.css'

type ArchiveProps = {
  content: ArchiveContent
  step: ArchiveStep
  sheet: ActiveSheet | null
  sheetOpen: boolean
  onStep: (step: ArchiveStep) => void
  onOpen: (id: ArchiveMenuId) => void
  onClose: () => void
}

export default function Archive({
  content,
  step,
  sheet,
  sheetOpen,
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
  )

  return (
    <main
      className={styles.screen}
      data-step={step}
      data-sheet={sheetOpen}
      style={screenStyle}
      {...gestures}
    >
      <NightSky step={step} />
      <div className={styles.column}>
        <div className={styles.stage} inert={sheetOpen}>
          <svg className={styles.hero} viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="80" className={styles.heroDisc} />
            <path d="M100 20 A80 80 0 0 1 100 180 Z" fill="#e6eefc" />
            <line x1="100" y1="6" x2="100" y2="194" className={styles.heroString} />
          </svg>

          <header className={styles.brand} inert={!intro}>
            <p className={styles.kanji} lang="ja">
              {brand.kanji}
            </p>
            <h1>{brand.title}</h1>
            <p className={styles.caption}>{brand.caption}</p>
            <p className={styles.dedication}>{brand.dedication}</p>
          </header>

          <div className={styles.shortBrand} aria-hidden="true">
            <p className={styles.shortTitle}>
              {brand.shortTitle.map((word) => (
                <span key={word}>{word}</span>
              ))}
            </p>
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
