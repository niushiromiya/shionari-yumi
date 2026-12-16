import { Link } from 'react-router-dom'

import styles from './styles.module.css'

export default function ScanPage() {
  return (
    <main className={styles.page}>
      <h1>Shionari Yumi: An Archive of Narumi Gen</h1>
      <p>Arahkan kamera ke ilustrasi postcard.</p>
      <p className={styles.note}>
        Kamera hanya dipakai untuk mengenali gambar di perangkatmu. Tidak ada yang direkam atau
        diunggah.
      </p>
      <Link className={styles.button} to="/archive">
        Buka arsip langsung
      </Link>
    </main>
  )
}
