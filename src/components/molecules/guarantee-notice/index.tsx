import { ShieldCheck, Ticket } from 'lucide-react'

import { useGuaranteeDialog } from './action'
import styles from './styles.module.css'

type GuaranteeNoticeProps = {
  text: string
  linkLabel: string
  dialog: {
    title: string
    description: string
    perk: string
    closeLabel: string
  }
}

export default function GuaranteeNotice({ text, linkLabel, dialog }: GuaranteeNoticeProps) {
  const { dialogRef, titleId, open, close, closeOnBackdrop } = useGuaranteeDialog()

  return (
    <div className={styles.notice}>
      <ShieldCheck className={styles.icon} size={20} aria-hidden="true" />
      <p className={styles.text}>
        {text}{' '}
        <button type="button" className={styles.trigger} onClick={open}>
          {linkLabel}
        </button>
      </p>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClick={closeOnBackdrop}
      >
        <div className={styles.panel}>
          <h2 id={titleId} className={styles.title}>
            {dialog.title}
          </h2>
          <div className={styles.body}>
            <p className={styles.description}>{dialog.description}</p>
            <p className={styles.perk}>
              <Ticket size={20} aria-hidden="true" />
              {dialog.perk}
            </p>
          </div>
          <button type="button" className={styles.close} onClick={close}>
            {dialog.closeLabel}
          </button>
        </div>
      </dialog>
    </div>
  )
}
