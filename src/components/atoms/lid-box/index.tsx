import { resolveFlap } from '@/utils/lid'

import styles from './styles.module.css'

type LidBoxProps = {
  brand: string
}

const left = resolveFlap(0, 0)
const right = resolveFlap(1, 0)

export default function LidBox({ brand }: LidBoxProps) {
  return (
    <svg className={styles.box} viewBox="-43 -90 280 230" aria-hidden="true">
      <ellipse className={styles.shadow} cx="97" cy="122" rx="92" ry="9" data-shadow />
      <g data-box>
        <polygon points="65,-25 195,-25 130,0 65,0" fill="#5a3f22" />
        <polygon points="0,0 65,-25 65,0" fill="#6d4e2c" />
        <polygon points="0,0 130,0 130,113 0,113" fill="#c58f52" />
        <polygon points="130,0 195,-25 195,89 130,113" fill="#a8743d" />
        <rect x="52" width="26" height="32" fill="#e9cf9f" />
        <text
          x="65"
          y="71"
          textAnchor="middle"
          textLength="91"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="18"
          fill="#3b2a18"
        >
          {brand}
        </text>
        <path
          d="M23 82 Q65 97 105 81 M96 77 L106 80 L101 89"
          fill="none"
          stroke="#3b2a18"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g data-flap="0">
          <polygon
            data-part="board"
            points={left.board}
            fill={left.color}
            stroke={left.color}
            strokeWidth="0.6"
          />
          <polygon data-part="tape" points={left.tape} fill="#e9cf9f" />
        </g>
        <g data-flap="1">
          <polygon
            data-part="board"
            points={right.board}
            fill={right.color}
            stroke={right.color}
            strokeWidth="0.6"
          />
          <polygon data-part="tape" points={right.tape} fill="#e9cf9f" />
        </g>
      </g>
    </svg>
  )
}
