import styles from './styles.module.css'

import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'

import type { ArchiveStep } from '@/common/constants/archive-step'
import { MeteorTiming } from '@/common/constants/meteor-timing'
import { prefersReducedMotion } from '@/utils/motion'
import { createMeteor, createStars, type Meteor, type Star } from '@/utils/sky'

type FlyingMeteor = Meteor & { id: number; delay: number }

let nextId = 0

function starStyle(star: Star) {
  return {
    left: `${star.left}%`,
    top: `${star.top}%`,
    width: star.size,
    height: star.size,
    animationDuration: `${star.duration}s`,
    animationDelay: `${star.delay}s`,
    '--low': star.low,
    '--high': star.high,
  } as CSSProperties
}

function meteorStyle(meteor: FlyingMeteor) {
  return {
    left: `${meteor.x}%`,
    top: `${meteor.y}%`,
    width: `${meteor.length}rem`,
    animationDuration: `${meteor.duration}s`,
    animationDelay: `${meteor.delay}ms`,
    '--angle': `${meteor.angle}deg`,
    '--distance': `${meteor.distance}rem`,
  } as CSSProperties
}

export function useNightSky(step: ArchiveStep) {
  const [stars] = useState(() => createStars())
  const [meteors, setMeteors] = useState<FlyingMeteor[]>([])

  useEffect(() => {
    if (prefersReducedMotion()) {
      return
    }

    let timer = 0

    function schedule(wait: number) {
      timer = window.setTimeout(() => {
        if (!document.hidden) {
          shoot(0)
        }

        schedule(MeteorTiming.MIN_GAP_MS + Math.random() * MeteorTiming.GAP_RANGE_MS)
      }, wait)
    }

    function shoot(delay: number) {
      nextId += 1
      const meteor = { ...createMeteor(), id: nextId, delay }
      setMeteors((current) => [...current, meteor])
    }

    const opening = window.setTimeout(() => shoot(MeteorTiming.STEP_DELAY_MS), 0)
    schedule(MeteorTiming.FIRST_MS)

    return () => {
      window.clearTimeout(opening)
      window.clearTimeout(timer)
    }
  }, [step])

  const remove = (id: number) => setMeteors((current) => current.filter((item) => item.id !== id))

  return {
    stars: stars.map((star) => ({ id: star.id, style: starStyle(star) })),
    meteors: meteors.map((meteor) => ({
      id: meteor.id,
      style: meteorStyle(meteor),
      onEnd: () => remove(meteor.id),
    })),
  }
}

export function renderStars(stars: ReturnType<typeof useNightSky>['stars']) {
  return stars.map((star) => <i key={star.id} className={styles.star} style={star.style} />)
}

export function renderMeteors(meteors: ReturnType<typeof useNightSky>['meteors']) {
  return meteors.map((meteor) => (
    <span
      key={meteor.id}
      className={styles.meteor}
      style={meteor.style}
      onAnimationEnd={meteor.onEnd}
    />
  ))
}
