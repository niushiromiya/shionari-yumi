import styles from './styles.module.css'

type LoadingLabelProps = {
  label: string
}

export default function LoadingLabel({ label }: LoadingLabelProps) {
  return (
    <p className={styles.label}>
      {label}
      <span className={styles.dots} aria-hidden="true">
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </span>
    </p>
  )
}
