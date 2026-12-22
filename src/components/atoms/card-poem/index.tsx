import styles from './styles.module.css'

type CardPoemProps = {
  lines: string[]
}

export default function CardPoem({ lines }: CardPoemProps) {
  return (
    <p className={styles.poem} lang="ja">
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </p>
  )
}
