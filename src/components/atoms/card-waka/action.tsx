import type { CSSProperties } from 'react'

import type { WakaContent } from '@/common/models/archive'

export function resolveWaka({ lines, romaji }: WakaContent) {
  return {
    poemLines: lines.map((text, index) => ({
      id: text,
      text,
      style: { '--step': index } as CSSProperties,
    })),
    romajiLines: romaji.map((text) => ({ id: text, text })),
  }
}

export function renderPoemLines(content: WakaContent) {
  return resolveWaka(content).poemLines.map(({ id, text, style }) => (
    <span key={id} style={style}>
      {text}
    </span>
  ))
}

export function renderRomajiLines(content: WakaContent) {
  return resolveWaka(content).romajiLines.map(({ id, text }) => <span key={id}>{text}</span>)
}
