import type { ComponentType } from 'react'

import CardKanji from '@/components/atoms/card-kanji'
import CardDialogue from '@/components/atoms/card-dialogue'
import CardDisguise from '@/components/atoms/card-disguise'
import CardSymbol from '@/components/atoms/card-symbol'
import CardText from '@/components/atoms/card-text'
import CardCalendar from '@/components/atoms/card-calendar'
import CardDefinition from '@/components/atoms/card-definition'
import CardHomophone from '@/components/atoms/card-homophone'
import CardPhases from '@/components/atoms/card-phases'
import CardWaka from '@/components/atoms/card-waka'

import { CardBlock } from '@/common/constants/card-block'
import { CardElement } from '@/common/constants/card-element'
import { CardKind } from '@/common/constants/card-kind'
import { CardLayout } from '@/common/constants/card-layout'
import { CardStyle } from '@/common/constants/card-style'
import type { ArchiveCard, CardBlockData } from '@/common/models/archive'

function text(element: CardElement, style: CardStyle, value?: string, lang?: string) {
  if (!value) {
    return null
  }

  return { type: CardBlock.TEXT as const, element, style, text: value, lang }
}

function eyebrow(value?: string) {
  return text(CardElement.SPAN, CardStyle.EYEBROW, value)
}

function body(value: string) {
  return text(CardElement.PARAGRAPH, CardStyle.PLACEHOLDER, value)
}

function listCardBlocks(card: ArchiveCard): (CardBlockData | null)[] {
  switch (card.kind) {
    case CardKind.KANJI:
      return [
        {
          type: CardBlock.KANJI,
          character: card.character,
          onyomi: card.onyomi,
          kunyomi: card.kunyomi,
          meanings: card.meanings,
        },
      ]
    case CardKind.FULL_NAME:
      return [
        eyebrow(card.eyebrow),
        text(CardElement.HEADING, CardStyle.FULL_NAME, card.name, 'ja'),
        text(CardElement.SPAN, CardStyle.ROMAJI, card.romaji),
        body(card.body),
      ]
    case CardKind.NOTE:
      return [
        text(CardElement.SPAN, CardStyle.BULLET, '※'),
        body(card.body),
        text(CardElement.SPAN, CardStyle.TAG, card.tag),
      ]
    case CardKind.HOMOPHONE:
      return [
        {
          type: CardBlock.HOMOPHONE,
          kanji: card.kanji,
          intro: card.intro,
          meanings: card.meanings,
          closing: card.closing,
          sources: card.sources,
        },
      ]
    case CardKind.DEFINITION:
      return [
        {
          type: CardBlock.DEFINITION,
          kanji: card.kanji,
          caption: card.caption,
          quote: card.quote,
          paragraphs: card.paragraphs,
          sources: card.sources,
        },
      ]
    case CardKind.PHASES:
      return [
        {
          type: CardBlock.PHASES,
          kanji: card.kanji,
          intro: card.intro,
          phases: card.phases,
          note: card.note,
          sources: card.sources,
        },
      ]
    case CardKind.CALENDAR:
      return [
        {
          type: CardBlock.CALENDAR,
          year: card.year,
          initialMonth: card.initialMonth,
          months: card.months,
          highlight: card.highlight,
          note: card.note,
          sources: card.sources,
        },
      ]
    case CardKind.WAKA:
      return [
        {
          type: CardBlock.WAKA,
          lines: card.lines,
          poet: card.poet,
          romaji: card.romaji,
          translation: card.translation,
          source: card.source,
        },
      ]
    case CardKind.DIALOGUE:
      return [{ type: CardBlock.DIALOGUE, exchanges: card.exchanges, paragraphs: card.paragraphs }]
    case CardKind.DISGUISE:
      return [
        {
          type: CardBlock.DISGUISE,
          alias: card.alias,
          between: card.between,
          real: card.real,
          closing: card.closing,
        },
      ]
    case CardKind.BIRTH_SYMBOL:
      return [
        {
          type: CardBlock.SYMBOL,
          visual: card.visual,
          japanese: card.japanese,
          name: card.name,
          nameItalic: card.nameItalic,
          latin: card.latin,
          latinItalic: card.latinItalic,
          label: card.label,
          meaning: card.meaning,
          story: card.story,
          sources: card.sources,
          credit: card.credit,
        },
      ]
  }
}

export function resolveCardLayout(card: ArchiveCard) {
  if (card.kind === CardKind.BIRTH_SYMBOL) {
    return CardLayout.FILL
  }

  return CardLayout.STACKED
}

export function resolveCardBlocks(card: ArchiveCard) {
  return listCardBlocks(card)
    .filter((block) => block !== null)
    .map((block, index) => ({ id: `${card.id}-${index}`, block }))
}

const cardBlocks = {
  [CardBlock.TEXT]: CardText,
  [CardBlock.KANJI]: CardKanji,
  [CardBlock.SYMBOL]: CardSymbol,
  [CardBlock.WAKA]: CardWaka,
  [CardBlock.DIALOGUE]: CardDialogue,
  [CardBlock.DISGUISE]: CardDisguise,
  [CardBlock.HOMOPHONE]: CardHomophone,
  [CardBlock.DEFINITION]: CardDefinition,
  [CardBlock.CALENDAR]: CardCalendar,
  [CardBlock.PHASES]: CardPhases,
}

export function renderCardBlocks(card: ArchiveCard) {
  return resolveCardBlocks(card).map(({ id, block }) => {
    const Block = cardBlocks[block.type] as ComponentType<CardBlockData>
    return <Block key={id} {...block} />
  })
}
