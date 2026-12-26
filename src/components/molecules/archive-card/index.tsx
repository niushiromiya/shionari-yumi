import type { ComponentType } from 'react'

import { CardBlock } from '@/common/constants/card-block'
import type { ArchiveCard as Card, CardBlockData } from '@/common/models/archive'
import CardKanji from '@/components/atoms/card-kanji'
import CardDialogue from '@/components/atoms/card-dialogue'
import CardDisguise from '@/components/atoms/card-disguise'
import CardSwatch from '@/components/atoms/card-swatch'
import CardText from '@/components/atoms/card-text'
import CardVocabulary from '@/components/atoms/card-vocabulary'
import CardWaka from '@/components/atoms/card-waka'

import { resolveCardBlocks } from './action'
import styles from './styles.module.css'

const cardBlocks = {
  [CardBlock.TEXT]: CardText,
  [CardBlock.KANJI]: CardKanji,
  [CardBlock.SWATCH]: CardSwatch,
  [CardBlock.WAKA]: CardWaka,
  [CardBlock.DIALOGUE]: CardDialogue,
  [CardBlock.DISGUISE]: CardDisguise,
  [CardBlock.VOCABULARY]: CardVocabulary,
}

type ArchiveCardProps = {
  card: Card
}

export default function ArchiveCard({ card }: ArchiveCardProps) {
  return (
    <div className={styles.frame}>
      <div className={styles.body}>
        {resolveCardBlocks(card).map(({ id, block }) => {
          const Block = cardBlocks[block.type] as ComponentType<CardBlockData>
          return <Block key={id} {...block} />
        })}
      </div>
    </div>
  )
}
