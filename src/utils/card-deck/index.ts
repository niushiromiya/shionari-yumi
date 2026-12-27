import { Swipe } from '@/common/constants/swipe'

export type CardDrag = {
  dx: number
  width: number
}

export type CardPose = {
  x: string
  y: number
  scale: number
  rotate: number
  opacity: number
  zIndex: number
}

export function wrapIndex(index: number, total: number) {
  return ((index % total) + total) % total
}

export function resolveSwipe(
  current: number,
  total: number,
  dx: number,
  elapsed: number,
  width: number,
) {
  const far = Math.abs(dx) > width * Swipe.DISTANCE_RATIO
  const fast = Math.abs(dx) / Math.max(1, elapsed) > Swipe.VELOCITY

  if (!far && !fast) {
    return current
  }

  return wrapIndex(current - Math.sign(dx), total)
}

function restPose(offset: number): CardPose {
  const pose = { x: '0px', y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 200 }

  if (offset === 0) {
    return pose
  }

  let opacity = Math.max(0, 1 - 0.28 * offset)
  if (offset > 3) {
    opacity = 0
  }

  return { ...pose, y: 12 * offset, scale: 1 - 0.045 * offset, opacity, zIndex: 100 - offset }
}

function pulledPose(pose: CardPose, total: number, { dx, width }: CardDrag): CardPose {
  if (dx < 0) {
    return { ...pose, x: `${dx}px`, rotate: (dx / width) * 18 }
  }

  if (total < 2) {
    const x = dx * 0.25
    return { ...pose, x: `${x}px`, rotate: (x / width) * 18 }
  }

  return { ...pose, scale: 0.97 }
}

export function resolveCardPose(
  index: number,
  current: number,
  total: number,
  drag: CardDrag | null,
): CardPose {
  const offset = wrapIndex(index - current, total)
  const pose = restPose(offset)

  if (!drag) {
    return pose
  }

  if (offset === 0) {
    return pulledPose(pose, total, drag)
  }

  if (offset === total - 1 && drag.dx > 0) {
    const hidden = -1.3 * drag.width
    const x = Math.min(0, hidden + drag.dx * 1.6)
    return {
      ...pose,
      x: `${x}px`,
      y: 0,
      scale: 1,
      rotate: -14 * (x / hidden),
      opacity: 1,
      zIndex: 300,
    }
  }

  if (offset === 1 && drag.dx < 0) {
    const progress = Math.min(1, -drag.dx / (drag.width * 0.6))
    return {
      ...pose,
      y: 12 * (1 - progress),
      scale: 0.955 + 0.045 * progress,
      opacity: 0.72 + 0.28 * progress,
    }
  }

  return pose
}
