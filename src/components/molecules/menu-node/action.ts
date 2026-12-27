import type { CSSProperties } from 'react'

import { ArchiveStep } from '@/common/constants/archive-step'
import type { ArchiveMenu } from '@/common/models/archive'

function resolveLink(menu: ArchiveMenu) {
  if ('to' in menu) {
    return menu.to
  }

  return null
}

export function resolveMenuNode(menu: ArchiveMenu, index: number) {
  return {
    id: `menu-${menu.id}`,
    style: { '--index': index } as CSSProperties,
    to: resolveLink(menu),
    linkState: { step: ArchiveStep.MENU },
  }
}
