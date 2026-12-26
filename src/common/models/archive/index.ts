import type { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import type { CardBlock } from '@/common/constants/card-block'
import type { CardElement } from '@/common/constants/card-element'
import type { CardKind } from '@/common/constants/card-kind'
import type { CardStyle } from '@/common/constants/card-style'
import type { MoonPhase } from '@/common/constants/moon-phase'

export type VocabularyEntry = {
  term: string
  definition: string
}

export type KanjiReading = {
  kana: string
  romaji: string
}

export type WakaContent = {
  lines: string[]
  poet: string
  romaji: string[]
  translation: string
  source: string
}

export type DialogueContent = {
  exchanges: { speech: string; speaker: string }[]
  paragraphs: string[]
}

// splitAt colours only the left part of a kanji; the value is where the gap sits, in em
export type NameGlyph = { text: string; accent?: boolean; splitAt?: number }

export type DisguiseContent = {
  alias: { kanji: NameGlyph[]; reading: string; note: string }
  between: string
  real: { kanji: NameGlyph[]; reading: string }
  pieces: string
  closing: string
}

export type CardWakaBlock = { type: CardBlock.WAKA } & WakaContent

export type CardDialogueBlock = { type: CardBlock.DIALOGUE } & DialogueContent

export type CardDisguiseBlock = { type: CardBlock.DISGUISE } & DisguiseContent

export type ArchiveCard = { id: string } & (
  | {
      kind: CardKind.KANJI
      character: string
      onyomi?: KanjiReading[]
      kunyomi?: KanjiReading[]
      meanings: string[]
    }
  | { kind: CardKind.FULL_NAME; eyebrow: string; name: string; romaji: string; body: string }
  | { kind: CardKind.NOTE; body: string; tag?: string }
  | { kind: CardKind.VOCABULARY; eyebrow: string; entries: VocabularyEntry[] }
  | ({ kind: CardKind.WAKA } & WakaContent)
  | ({ kind: CardKind.DIALOGUE } & DialogueContent)
  | ({ kind: CardKind.DISGUISE } & DisguiseContent)
  | { kind: CardKind.BIRTH_SYMBOL; eyebrow: string; name: string; body: string }
)

export type CardTextBlock = {
  type: CardBlock.TEXT
  element: CardElement
  style: CardStyle
  text: string
  lang?: string
}

export type CardKanjiBlock = {
  type: CardBlock.KANJI
  character: string
  onyomi?: KanjiReading[]
  kunyomi?: KanjiReading[]
  meanings: string[]
}

export type CardBlockData =
  | CardTextBlock
  | CardKanjiBlock
  | { type: CardBlock.SWATCH }
  | CardWakaBlock
  | CardDialogueBlock
  | CardDisguiseBlock
  | { type: CardBlock.VOCABULARY; entries: VocabularyEntry[] }

export type ArchiveDeck = {
  id: string
  label: string
  cards: ArchiveCard[]
}

type MenuBase = {
  id: ArchiveMenuId
  label: string
  title: string
  phase: MoonPhase
}

export type SheetMenu = MenuBase & { decks: ArchiveDeck[] }

export type LinkMenu = MenuBase & { to: string }

export type ArchiveMenu = SheetMenu | LinkMenu

export type ActiveSheet = {
  menu: SheetMenu
  key: string
}

export type Archive = {
  brand: {
    kanji: string
    title: string
    caption: string
    shortTitle: string[]
    dedication: string
  }
  menus: ArchiveMenu[]
}
