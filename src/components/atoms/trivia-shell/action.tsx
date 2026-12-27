import type { TriviaSource } from '@/common/models/archive'

function separatorFor(index: number) {
  if (index === 0) {
    return ''
  }

  return ', '
}

export function resolveSources(sources: TriviaSource[]) {
  return sources.map((source, index) => ({
    id: source.href,
    separator: separatorFor(index),
    ...source,
  }))
}

export function renderSources(sources: TriviaSource[]) {
  return resolveSources(sources).map(({ id, separator, label, href }) => (
    <span key={id}>
      {separator}
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    </span>
  ))
}
