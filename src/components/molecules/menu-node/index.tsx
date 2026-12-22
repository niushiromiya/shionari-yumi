import { Link } from 'react-router-dom'

import type { ArchiveMenu } from '@/common/models/archive'
import MoonIcon from '@/components/atoms/moon-icon'

import { resolveMenuNode } from './action'
import styles from './styles.module.css'

type MenuNodeProps = {
  menu: ArchiveMenu
  index: number
  rippling: boolean
  onSelect: () => void
}

export default function MenuNode({ menu, index, rippling, onSelect }: MenuNodeProps) {
  const { id, style, to, linkState } = resolveMenuNode(menu, index)
  const content = (
    <>
      <span className={styles.icon}>
        <MoonIcon phase={menu.phase} className={styles.moon} />
        {rippling && <span className={styles.ripple} />}
      </span>
      <span className={styles.label}>{menu.label}</span>
    </>
  )

  if (to) {
    return (
      <Link id={id} className={styles.node} style={style} to={to} state={linkState}>
        {content}
      </Link>
    )
  }

  return (
    <button id={id} type="button" className={styles.node} style={style} onClick={onSelect}>
      {content}
    </button>
  )
}
