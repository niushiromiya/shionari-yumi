import MenuNode from '@/components/molecules/menu-node'

import { useEffect, useRef, useState } from 'react'

import { ArchiveTiming } from '@/common/constants/archive-timing'
import type { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import type { ArchiveMenu } from '@/common/models/archive'
import { prefersReducedMotion } from '@/utils/motion'

function resolveDelay() {
  if (prefersReducedMotion()) {
    return 0
  }

  return ArchiveTiming.SHEET_DELAY_MS
}

export function useMoonMenu(menus: ArchiveMenu[], onOpen: (id: ArchiveMenuId) => void) {
  const [pressed, setPressed] = useState<ArchiveMenuId | null>(null)
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function select(id: ArchiveMenuId) {
    if (pressed) {
      return
    }

    setPressed(id)
    timer.current = window.setTimeout(() => {
      setPressed(null)
      onOpen(id)
    }, resolveDelay())
  }

  return menus.map((menu, index) => ({
    menu,
    index,
    rippling: pressed === menu.id,
    onSelect: () => select(menu.id),
  }))
}

export function renderNodes(items: ReturnType<typeof useMoonMenu>) {
  return items.map(({ menu, index, rippling, onSelect }) => (
    <MenuNode key={menu.id} menu={menu} index={index} rippling={rippling} onSelect={onSelect} />
  ))
}
