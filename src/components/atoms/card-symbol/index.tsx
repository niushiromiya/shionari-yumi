import type { CardSymbolBlock } from '@/common/models/archive'

import {
  renderArt,
  renderCredit,
  renderJapanese,
  renderLatin,
  renderSources,
  renderTerm,
} from './action'
import styles from './styles.module.css'

export default function CardSymbol({
  visual,
  japanese,
  name,
  nameItalic,
  latin,
  latinItalic,
  label,
  meaning,
  story,
  sources,
  credit,
}: CardSymbolBlock) {
  return (
    <div className={styles.content}>
      <div className={styles.head}>
        <div>
          {renderJapanese(japanese)}
          <p className={styles.name}>{renderTerm(name, nameItalic)}</p>
          {renderLatin(latin, latinItalic)}
        </div>
        {renderArt(visual)}
      </div>
      <div>
        <p className={styles.label}>{label}</p>
        <p className={styles.meaning}>{meaning}</p>
      </div>
      <p>{story}</p>
      <p className={styles.source}>
        Sumber: {renderSources(sources)}
        {renderCredit(credit)}
      </p>
    </div>
  )
}
