import { Link } from 'react-router-dom'

import { PillVariant } from '@/common/constants/pill-variant'

import styles from './styles.module.css'

type PillActionProps = {
  label: string
  variant?: PillVariant
  to?: string
  onClick?: () => void
}

export default function PillAction({
  label,
  variant = PillVariant.PRIMARY,
  to,
  onClick,
}: PillActionProps) {
  const className = `${styles.pill} ${styles[variant]}`

  if (to) {
    return (
      <Link className={className} to={to}>
        {label}
      </Link>
    )
  }

  return (
    <button className={className} type="button" onClick={onClick}>
      {label}
    </button>
  )
}
