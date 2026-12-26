import { CardBlock } from '@/common/constants/card-block'
import { CardElement } from '@/common/constants/card-element'
import { CardKind } from '@/common/constants/card-kind'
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
    case CardKind.VOCABULARY:
      return [
        text(CardElement.HEADING, CardStyle.EYEBROW, card.eyebrow),
        { type: CardBlock.VOCABULARY, entries: card.entries },
      ]
    case CardKind.POEM:
      return [
        text(CardElement.HEADING, CardStyle.EYEBROW, card.eyebrow),
        { type: CardBlock.POEM, lines: card.lines },
        body(card.body),
      ]
    case CardKind.STORY:
      return [
        text(CardElement.SPAN, CardStyle.TAG, card.tag),
        eyebrow(card.eyebrow),
        text(CardElement.SPAN, CardStyle.FULL_NAME, card.name, 'ja'),
        text(CardElement.HEADING, CardStyle.HEADING, card.heading),
        body(card.body),
      ]
    case CardKind.BIRTH_SYMBOL:
      return [
        eyebrow(card.eyebrow),
        { type: CardBlock.SWATCH },
        text(CardElement.HEADING, CardStyle.BIRTH_NAME, card.name),
        body(card.body),
      ]
  }
}

export function resolveCardBlocks(card: ArchiveCard) {
  return listCardBlocks(card)
    .filter((block) => block !== null)
    .map((block, index) => ({ id: `${card.id}-${index}`, block }))
}
