import styles from './styles.module.css'

type OpenBoxProps = {
  brand: string
  opened: boolean
}

export default function OpenBox({ brand, opened }: OpenBoxProps) {
  return (
    <svg className={styles.box} data-opened={opened} viewBox="0 0 200 200" aria-hidden="true">
      <ellipse className={styles.glow} cx="100" cy="96" rx="70" ry="46" />
      <polygon points="40,96 70,76 170,76 140,96" fill="#8a5c2e" />
      <g className={styles.letter}>
        <rect x="68" y="78" width="64" height="44" rx="3" fill="#e9cf9f" />
        <path d="M68 80 L100 104 L132 80" fill="none" stroke="#8a5c2e" strokeWidth="2" />
      </g>
      <polygon points="40,96 140,96 140,170 40,170" fill="#c58f52" />
      <polygon points="140,96 170,76 170,150 140,170" fill="#a8743d" />
      <text
        x="90"
        y="140"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="14"
        fontWeight="800"
        fill="#3b2a18"
      >
        {brand}
      </text>
      <polygon className={styles.left} points="40,96 90,96 120,76 70,76" fill="#dca86a" />
      <polygon className={styles.openLeft} points="40,96 70,76 36,42 6,62" fill="#dca86a" />
      <polygon className={styles.openRight} points="140,96 170,76 200,44 170,64" fill="#d29d5e" />
      <polygon className={styles.right} points="90,96 140,96 170,76 120,76" fill="#d29d5e" />
    </svg>
  )
}
