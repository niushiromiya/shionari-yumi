import { Starfield } from '@/common/constants/starfield'

export type Star = {
  id: number
  left: number
  top: number
  size: number
  duration: number
  delay: number
  low: number
  high: number
}

export type Meteor = {
  x: number
  y: number
  angle: number
  length: number
  distance: number
  duration: number
}

function seeded(seed: number) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

export function createStars(count: number = Starfield.COUNT): Star[] {
  const random = seeded(Starfield.SEED)

  return Array.from({ length: count }, (_, id) => ({
    id,
    size: 1 + random() * 1.6,
    left: random() * 100,
    top: random() * 100,
    duration: 3 + random() * 6,
    delay: -random() * 8,
    low: 0.08 + random() * 0.2,
    high: 0.45 + random() * 0.4,
  }))
}

function direction(random: () => number) {
  if (random() < 0.5) {
    return { x: 5 + random() * 55, angle: 20 + random() * 20 }
  }

  return { x: 40 + random() * 55, angle: 140 + random() * 20 }
}

export function createMeteor(random: () => number = Math.random): Meteor {
  return {
    ...direction(random),
    y: 2 + random() * 42,
    length: 4 + random() * 4,
    distance: 12 + random() * 10,
    duration: 1 + random() * 0.8,
  }
}
