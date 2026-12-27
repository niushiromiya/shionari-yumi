import { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import { CardKind } from '@/common/constants/card-kind'
import { SymbolVisual } from '@/common/constants/symbol-visual'
import { archive } from '@/data/archive'
import { findSheetMenu } from '@/utils/archive-menu'

const decks = archive.menus.flatMap((menu) => {
  if ('decks' in menu) {
    return menu.decks
  }

  return []
})

const photos = Object.keys(import.meta.glob('/public/assets/simbol/*.jpg'))

describe('archive data', () => {
  it('keeps menu ids unique', () => {
    const ids = archive.menus.map((menu) => menu.id)

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('keeps card ids unique', () => {
    const ids = decks.flatMap((deck) => deck.cards.map((card) => card.id))

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('fills the required menu fields', () => {
    for (const menu of archive.menus) {
      expect(menu.label).not.toBe('')
      expect(menu.title).not.toBe('')
    }
  })

  it('gives every symbol deck a cover and ships its photos', () => {
    const symbol = findSheetMenu(archive.menus, ArchiveMenuId.SYMBOL)

    expect(symbol?.decks.map((deck) => deck.cover?.kanji)).toEqual(['花', '星', '色'])
    expect(symbol?.decks.map((deck) => deck.cards.length)).toEqual([4, 1, 1])

    for (const card of symbol?.decks[0].cards ?? []) {
      if (card.kind === CardKind.BIRTH_SYMBOL && card.visual.type === SymbolVisual.PHOTO) {
        expect(photos).toContain(`/public${card.visual.src}`)
        expect(card.credit).toBeDefined()
      }
    }
  })

  it('orders the menus from new moon to full moon', () => {
    expect(archive.menus.map((menu) => menu.id)).toEqual([
      ArchiveMenuId.AKSARA,
      ArchiveMenuId.TRIVIA,
      ArchiveMenuId.ABOUT,
      ArchiveMenuId.SYMBOL,
      ArchiveMenuId.ORDER,
    ])
  })
})
