import type { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import type { ArchiveMenu } from '@/common/models/archive'
import MenuNode from '@/components/molecules/menu-node'

import { useMoonMenu } from './action'
import styles from './styles.module.css'

type MoonMenuProps = {
  menus: ArchiveMenu[]
  hidden: boolean
  onOpen: (id: ArchiveMenuId) => void
}

export default function MoonMenu({ menus, hidden, onOpen }: MoonMenuProps) {
  const items = useMoonMenu(menus, onOpen)

  return (
    <>
      <div className={styles.axis} data-shown={!hidden} aria-hidden="true" />
      <nav className={styles.nodes} aria-label="Menu arsip" inert={hidden}>
        {items.map(({ menu, index, rippling, onSelect }) => (
          <MenuNode
            key={menu.id}
            menu={menu}
            index={index}
            rippling={rippling}
            onSelect={onSelect}
          />
        ))}
      </nav>
    </>
  )
}
