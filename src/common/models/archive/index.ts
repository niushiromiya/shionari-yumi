import type { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import type { CardBlock } from '@/common/constants/card-block'
import type { CardElement } from '@/common/constants/card-element'
import type { CardKind } from '@/common/constants/card-kind'
import type { CardStyle } from '@/common/constants/card-style'
import type { LunarPhase } from '@/common/constants/lunar-phase'
import type { MoonPhase } from '@/common/constants/moon-phase'
import type { SymbolVisual } from '@/common/constants/symbol-visual'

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

export type NameGlyph = {
  text: string
  accent?: boolean
  faded?: boolean
  ruby?: string
  splitAt?: number
}

export type TriviaSource = { label: string; href: string }

export type HomophoneContent = {
  kanji: NameGlyph[]
  intro: string
  meanings: { term: NameGlyph[]; meaning: string }[]
  closing: string
  sources: TriviaSource[]
}

export type DefinitionContent = {
  kanji: NameGlyph[]
  caption: string
  quote: string
  paragraphs: string[]
  sources: TriviaSource[]
}

export type MoonMoment = { day: number; time: string }

export type PhasesContent = {
  kanji: NameGlyph[]
  intro: string
  phases: {
    phase: LunarPhase
    term: NameGlyph[]
    name: string
    description: string
  }[]
  note: string
  sources: TriviaSource[]
}

export type CalendarContent = {
  year: number
  initialMonth: number
  months: { lastQuarter: MoonMoment[]; firstQuarter: MoonMoment[] }[]
  highlight: { month: number; day: number; label: string; story: string }
  note: string
  sources: TriviaSource[]
}

export type DisguiseContent = {
  alias: { kanji: NameGlyph[]; reading: string; note: string }
  between: string
  real: { kanji: NameGlyph[]; reading: string }
  closing: string
}

export type SymbolArt =
  | { type: SymbolVisual.PHOTO; src: string; alt: string }
  | { type: SymbolVisual.STAR_MAP }
  | { type: SymbolVisual.COLOR; hex: string }

export type SymbolContent = {
  visual: SymbolArt
  japanese: { text: string; reading?: string }
  name: string
  nameItalic?: boolean
  latin?: string
  latinItalic?: boolean
  label: string
  meaning: string
  story: string
  sources: TriviaSource[]
  credit?: TriviaSource
}

export type CardSymbolBlock = { type: CardBlock.SYMBOL } & SymbolContent

export type CardWakaBlock = { type: CardBlock.WAKA } & WakaContent

export type CardDialogueBlock = { type: CardBlock.DIALOGUE } & DialogueContent

export type CardDisguiseBlock = { type: CardBlock.DISGUISE } & DisguiseContent

export type CardHomophoneBlock = { type: CardBlock.HOMOPHONE } & HomophoneContent

export type CardDefinitionBlock = { type: CardBlock.DEFINITION } & DefinitionContent

export type CardCalendarBlock = { type: CardBlock.CALENDAR } & CalendarContent

export type CardPhasesBlock = { type: CardBlock.PHASES } & PhasesContent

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
  | ({ kind: CardKind.HOMOPHONE } & HomophoneContent)
  | ({ kind: CardKind.DEFINITION } & DefinitionContent)
  | ({ kind: CardKind.CALENDAR } & CalendarContent)
  | ({ kind: CardKind.PHASES } & PhasesContent)
  | ({ kind: CardKind.WAKA } & WakaContent)
  | ({ kind: CardKind.DIALOGUE } & DialogueContent)
  | ({ kind: CardKind.DISGUISE } & DisguiseContent)
  | ({ kind: CardKind.BIRTH_SYMBOL } & SymbolContent)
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
  | CardSymbolBlock
  | CardWakaBlock
  | CardDialogueBlock
  | CardDisguiseBlock
  | CardHomophoneBlock
  | CardDefinitionBlock
  | CardCalendarBlock
  | CardPhasesBlock

export type DeckCover = {
  kanji: string
  reading: string
}

export type ArchiveDeck = {
  id: string
  label: string
  cover?: DeckCover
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
