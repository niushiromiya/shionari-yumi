import { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import { archive } from '@/data/archive'

const decks = archive.menus.flatMap((menu) => {
  if ('decks' in menu) {
    return menu.decks
  }

  return []
})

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
