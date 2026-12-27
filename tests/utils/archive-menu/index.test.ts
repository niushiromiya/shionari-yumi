import { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import { ArchiveStep } from '@/common/constants/archive-step'
import { archive } from '@/data/archive'
import { findSheetMenu, resolveStep } from '@/utils/archive-menu'

describe('findSheetMenu', () => {
  it('finds a menu that opens a sheet', () => {
    expect(findSheetMenu(archive.menus, ArchiveMenuId.TRIVIA)?.id).toBe(ArchiveMenuId.TRIVIA)
  })

  it('ignores link menus and unknown ids', () => {
    expect(findSheetMenu(archive.menus, ArchiveMenuId.ORDER)).toBeNull()
    expect(findSheetMenu(archive.menus, 'unknown')).toBeNull()
    expect(findSheetMenu(archive.menus, null)).toBeNull()
  })
})

describe('resolveStep', () => {
  it('starts on the intro', () => {
    expect(resolveStep(false, null)).toBe(ArchiveStep.INTRO)
  })

  it('restores the menu from history state or an open sheet', () => {
    expect(resolveStep(false, { step: ArchiveStep.MENU })).toBe(ArchiveStep.MENU)
    expect(resolveStep(true, null)).toBe(ArchiveStep.MENU)
  })
})
