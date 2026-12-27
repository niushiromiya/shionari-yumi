import { ArchiveStep } from '@/common/constants/archive-step'
import type { ArchiveMenu, SheetMenu } from '@/common/models/archive'

export function findSheetMenu(menus: ArchiveMenu[], id: string | null): SheetMenu | null {
  const menu = menus.find((item) => item.id === id)

  if (!menu || !('decks' in menu)) {
    return null
  }

  return menu
}

export function resolveStep(sheetOpen: boolean, state: unknown): ArchiveStep {
  if (sheetOpen) {
    return ArchiveStep.MENU
  }

  if ((state as { step?: ArchiveStep } | null)?.step === ArchiveStep.MENU) {
    return ArchiveStep.MENU
  }

  return ArchiveStep.INTRO
}
