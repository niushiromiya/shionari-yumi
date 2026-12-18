import { PillVariant } from '@/common/constants/pill-variant'
import PillAction from '@/components/atoms/pill-action'

import { useImageUpload } from './action'
import styles from './styles.module.css'

type ImageUploadProps = {
  label: string
  onSelect: (file: File) => void
}

export default function ImageUpload({ label, onSelect }: ImageUploadProps) {
  const { inputRef, open, change } = useImageUpload(onSelect)

  return (
    <>
      <PillAction label={label} variant={PillVariant.GHOST} onClick={open} />
      <input
        ref={inputRef}
        className={styles.input}
        type="file"
        accept="image/*"
        onChange={change}
      />
    </>
  )
}
