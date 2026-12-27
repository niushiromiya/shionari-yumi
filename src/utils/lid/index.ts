const insideColor = '#b9874c'
const outsideColor = '#dca86a'

export function resolveFlap(index: number, degrees: number) {
  const radians = (degrees * Math.PI) / 180
  let hinge = 0
  let direction = 1

  if (index === 1) {
    hinge = 130
    direction = -1
  }

  const across = direction * 65 * Math.cos(radians)
  const down = -65 * Math.sin(radians)
  const point = (a: number, z: number) =>
    `${(hinge + across * a + 65 * z).toFixed(2)},${(down * a - 25 * z).toFixed(2)}`
  const inside = index === 0 && across * -25 - down * 65 > 0
  let color = outsideColor

  if (inside) {
    color = insideColor
  }

  return {
    board: [point(0, 0), point(0, 1), point(1, 1), point(1, 0)].join(' '),
    tape: [point(0.8, 0), point(0.8, 1), point(1, 1), point(1, 0)].join(' '),
    color,
    inside,
  }
}

export function openFlaps(container: Element, degrees: number) {
  container.querySelectorAll('[data-flap]').forEach((flap, index) => {
    const shape = resolveFlap(index, degrees)
    const board = flap.querySelector('[data-part="board"]')
    const tape = flap.querySelector<SVGElement>('[data-part="tape"]')

    board?.setAttribute('points', shape.board)
    board?.setAttribute('fill', shape.color)
    board?.setAttribute('stroke', shape.color)
    tape?.setAttribute('points', shape.tape)
    tape?.style.setProperty('display', '')

    if (shape.inside) {
      tape?.style.setProperty('display', 'none')
    }
  })
}
