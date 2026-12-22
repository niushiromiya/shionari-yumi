import { CardBlock } from '@/common/constants/card-block'
import { CardKind } from '@/common/constants/card-kind'
import { CardStyle } from '@/common/constants/card-style'
import type { CardBlockData } from '@/common/models/archive'
import { resolveCardBlocks } from '@/components/molecules/archive-card/action'

function styleOf(block: CardBlockData) {
  if (block.type === CardBlock.TEXT) {
    return block.style
  }

  return block.type
}

describe('resolveCardBlocks', () => {
  it('puts the note tag under the body', () => {
    const blocks = resolveCardBlocks({ id: 'note', kind: CardKind.NOTE, body: 'isi', tag: 'tag' })

    expect(blocks.map(({ block }) => styleOf(block))).toEqual([
      CardStyle.BULLET,
      CardStyle.PLACEHOLDER,
      CardStyle.TAG,
    ])
  })

  it('drops empty blocks and keeps ids unique', () => {
    const blocks = resolveCardBlocks({
      id: 'story',
      kind: CardKind.STORY,
      heading: 'judul',
      body: 'isi',
    })

    expect(blocks.map(({ id }) => id)).toEqual(['story-0', 'story-1'])
  })
})
