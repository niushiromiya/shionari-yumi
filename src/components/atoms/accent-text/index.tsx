import { renderAccentText } from './action'

type AccentTextProps = {
  value: string
}

export default function AccentText({ value }: AccentTextProps) {
  return renderAccentText(value)
}
