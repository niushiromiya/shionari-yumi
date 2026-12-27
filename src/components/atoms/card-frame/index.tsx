import type { ReactNode } from 'react'

import { CardLayout } from '@/common/constants/card-layout'
import { FrameTag } from '@/common/constants/frame-tag'

import styles from './styles.module.css'

type CardFrameProps = {
  children: ReactNode
  layout?: CardLayout
  tag?: FrameTag
}

export default function CardFrame({
  children,
  layout = CardLayout.STACKED,
  tag: Tag = FrameTag.BLOCK,
}: CardFrameProps) {
  return (
    <Tag className={styles.frame}>
      <Tag className={styles.body} data-layout={layout}>
        {children}
      </Tag>
    </Tag>
  )
}
