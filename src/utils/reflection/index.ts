type Point = [number, number]

const tilt = (-18 * Math.PI) / 180
const radius = 38
const scale = 80 / radius
const center = 100

function arc(from: number, to: number): Point[] {
  return Array.from({ length: 145 }, (_, i) => {
    const angle = from + ((to - from) * i) / 144
    return [radius * Math.sin(angle), -radius * Math.cos(angle)]
  })
}

function line(end: number): Point[] {
  return Array.from({ length: 81 }, (_, i) => [0, end - (2 * end * i) / 80])
}

const disc = arc(0, 2 * Math.PI)
const half = [...arc(0, Math.PI), ...line(radius)]
const string = line(45)

function toPath(points: Point[], progress: number) {
  const rest = (1 - progress) ** 2.2
  const shift = (y: number) =>
    (Math.sin(y * 0.19 - progress * 13) * 5.5 * (1 + y / 70) +
      Math.sin(y * 0.37 + progress * 8) * 1.8) *
    rest

  const commands = points.map(([x, y]) => {
    const screenX = x * Math.cos(tilt) - y * Math.sin(tilt)
    const screenY = x * Math.sin(tilt) + y * Math.cos(tilt)
    const movedX = screenX + shift(screenY)
    const localX = movedX * Math.cos(tilt) + screenY * Math.sin(tilt)
    const localY = -movedX * Math.sin(tilt) + screenY * Math.cos(tilt)

    return `${(center + localX * scale).toFixed(2)} ${(center + localY * scale).toFixed(2)}`
  })

  return `M${commands.join('L')}`
}

export function resolveMoonPaths(progress: number) {
  return {
    disc: `${toPath(disc, progress)}Z`,
    half: `${toPath(half, progress)}Z`,
    string: toPath(string, progress),
  }
}
