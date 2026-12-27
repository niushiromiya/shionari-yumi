import styles from './styles.module.css'

type ParcelProps = {
  brand: string
  still?: boolean
}

export default function Parcel({ brand, still = false }: ParcelProps) {
  return (
    <div className={styles.parcel} data-still={still} aria-hidden="true">
      <svg className={styles.box} viewBox="0 0 160 140" role="presentation" focusable="false">
        <polygon points="100,50 140,35 140,105 100,120" fill="#a8743d" />
        <polygon points="20,50 100,50 100,120 20,120" fill="#c58f52" />
        <polygon points="20,50 60,35 140,35 100,50" fill="#dca86a" />
        <polygon points="52,50 68,50 108,35 92,35" fill="#e9cf9f" />
        <rect x="52" y="50" width="16" height="20" fill="#e9cf9f" />
        <text
          x="60"
          y="94"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="11"
          fontWeight="800"
          fill="#3b2a18"
          textLength="56"
          lengthAdjust="spacingAndGlyphs"
        >
          {brand}
        </text>
        <path
          d="M34 100 Q58 110 84 99"
          fill="none"
          stroke="#3b2a18"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M80 96.5 L85 98.8 L81.4 103"
          fill="none"
          stroke="#3b2a18"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={styles.shadow} />
    </div>
  )
}
