import type { ArchiveCard as Card } from '@/common/models/archive'
import CardFrame from '@/components/atoms/card-frame'

import { renderCardBlocks, resolveCardLayout } from './action'

type ArchiveCardProps = {
  card: Card
}

export default function ArchiveCard({ card }: ArchiveCardProps) {
  return <CardFrame layout={resolveCardLayout(card)}>{renderCardBlocks(card)}</CardFrame>
}
