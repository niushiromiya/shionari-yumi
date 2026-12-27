import type { NameGlyph } from '@/common/models/archive'

import { renderGlyphs } from './action'

type FuriganaProps = {
  glyphs: NameGlyph[]
}

export default function Furigana({ glyphs }: FuriganaProps) {
  return <span lang="ja">{renderGlyphs(glyphs)}</span>
}
