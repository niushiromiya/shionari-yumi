import { Headset, MapPin, MessageCircle, Truck } from 'lucide-react'

import GlassCard from '@/components/atoms/glass-card'
import GuaranteeNotice from '@/components/molecules/guarantee-notice'
import jakdfLogo from '@/assets/jakdf-logo.webp'
import { comingSoon } from '@/data/coming-soon'

import styles from './styles.module.css'

export default function ComingSoon() {
  const { status, guarantee, shipping, address, product, help } = comingSoon

  return (
    <main className={styles.sky}>
      <div className={styles.stars} aria-hidden="true" />
      <div className={styles.twinkle} aria-hidden="true" />
      <div className={styles.content}>
        <GlassCard>
          <header className={styles.banner}>
            <h1 className={styles.bannerTitle}>{status.title}</h1>
            <p className={styles.bannerSubtitle}>{status.subtitle}</p>
          </header>

          <GuaranteeNotice
            text={guarantee.text}
            linkLabel={guarantee.linkLabel}
            dialog={guarantee.dialog}
          />

          <div className={styles.section}>
            <h2>{shipping.title}</h2>
            <p className={styles.line}>
              <Truck size={20} aria-hidden="true" />
              {shipping.method}
            </p>
          </div>

          <div className={styles.section}>
            <h2>{address.title}</h2>
            <p className={styles.line}>
              <MapPin size={20} aria-hidden="true" />
              {address.value}
            </p>
          </div>
        </GlassCard>

        <GlassCard>
          <a
            className={`${styles.row} ${styles.shop}`}
            href={help.support.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={styles.badge}>{product.shopBadge}</span>
            {product.shop}
          </a>
          <div className={styles.section}>
            <div className={styles.product}>
              <img
                className={styles.thumb}
                src={jakdfLogo}
                alt={product.imageAlt}
                width={1000}
                height={370}
              />
              <div className={styles.productInfo}>
                <div>
                  <p className={styles.productName}>{product.name}</p>
                  <p className={styles.variant}>{product.variant}</p>
                </div>
                <p className={styles.quantity}>{product.quantity}</p>
              </div>
            </div>
          </div>
          <p className={styles.total}>
            {product.totalLabel} <strong>{product.total}</strong>
          </p>
        </GlassCard>

        <GlassCard>
          <div className={styles.section}>
            <h2>{help.title}</h2>
          </div>
          <details className={styles.accordion}>
            <summary className={styles.row}>
              <MessageCircle size={20} aria-hidden="true" />
              {help.contact.label}
            </summary>
            <div className={styles.error}>
              <p className={styles.errorCode}>{help.contact.errorCode}</p>
              <p className={styles.errorCaption}>{help.contact.caption}</p>
            </div>
          </details>
          <a
            className={`${styles.row} ${styles.link}`}
            href={help.support.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Headset size={20} aria-hidden="true" />
            {help.support.label}
          </a>
        </GlassCard>
      </div>
    </main>
  )
}
