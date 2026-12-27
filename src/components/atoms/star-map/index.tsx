import styles from './styles.module.css'

export default function StarMap() {
  return (
    <svg
      className={styles.map}
      viewBox="9 5 110 110"
      role="img"
      aria-label="Rasi busur di Sagitarius, dengan Kaus Australis di ujung selatan"
    >
      <path d="M49.2 19.7 Q67.9 58.8 55.0 100.3" fill="none" stroke="#8f9ad0" strokeWidth=".8" />
      <path d="M49.2 19.7 L55.0 100.3" stroke="#8f9ad0" strokeWidth=".5" strokeDasharray="2 2" />
      <path d="M52.1 60.0 L83.7 64.7" stroke="#8f9ad0" strokeWidth=".5" strokeDasharray="2 2" />
      <circle cx="49.2" cy="19.7" r="2.4" fill="#dfe6fb" />
      <circle cx="60.0" cy="59.4" r="2.6" fill="#dfe6fb" />
      <circle cx="83.7" cy="64.7" r="2.2" fill="#dfe6fb" />
      <circle cx="55.0" cy="100.3" r="4.6" fill="#f0a6c0" />
    </svg>
  )
}
