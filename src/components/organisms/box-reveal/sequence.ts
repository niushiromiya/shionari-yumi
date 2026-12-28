import { RevealStyle } from '@/common/constants/reveal-style'
import { RevealTiming } from '@/common/constants/reveal-timing'
import { openFlaps } from '@/utils/lid'
import { prefersReducedMotion } from '@/utils/motion'
import { resolveMoonPaths } from '@/utils/reflection'

const easing = 'cubic-bezier(.3, 0, .3, 1)'
const maskImage = 'linear-gradient(95deg, #000 36%, transparent 64%)'
const revealStyle = RevealStyle.REFLECTION as RevealStyle

function createSession() {
  const animations: Animation[] = []
  let alive = true
  let frame = 0

  function play(element: Element, frames: Keyframe[], options: KeyframeAnimationOptions) {
    const animation = element.animate(frames, { fill: 'both', easing: 'ease-in-out', ...options })
    animations.push(animation)
    return animation.finished
  }

  function tween(duration: number, onFrame: (progress: number) => void) {
    return new Promise<void>((resolve) => {
      const start = performance.now()

      function step(now: number) {
        if (!alive) {
          return
        }

        const progress = Math.min(1, Math.max(0, now - start) / duration)
        onFrame(progress)

        if (progress < 1) {
          frame = window.requestAnimationFrame(step)
          return
        }

        resolve()
      }

      frame = window.requestAnimationFrame(step)
    })
  }

  return {
    play,
    tween,
    isAlive: () => alive,
    release: () => animations.forEach((animation) => animation.cancel()),
    stop: () => {
      alive = false
      window.cancelAnimationFrame(frame)
      animations.forEach((animation) => animation.cancel())
    },
  }
}

type Session = ReturnType<typeof createSession>

function findAll(selector: string) {
  return Array.from(document.querySelectorAll<HTMLElement | SVGElement>(selector))
}

function liftBox(room: HTMLElement, lift: number) {
  room
    .querySelector('[data-box]')
    ?.setAttribute('transform', `translate(0 ${-RevealTiming.BOB_LIFT * lift})`)
  room.querySelector('[data-shadow]')?.setAttribute('rx', String(92 * (1 - 0.35 * lift)))
}

function drawMoon(progress: number) {
  const paths = resolveMoonPaths(progress)

  findAll('[data-moon]').forEach((path) => {
    const part = path.getAttribute('data-moon') as keyof typeof paths
    path.setAttribute('d', paths[part])
  })
}

function setMask(lines: (HTMLElement | SVGElement)[]) {
  lines.forEach((line) => {
    line.style.setProperty('mask-image', maskImage)
    line.style.setProperty('-webkit-mask-image', maskImage)
    line.style.setProperty('mask-size', '300% 100%')
    line.style.setProperty('-webkit-mask-size', '300% 100%')
  })
}

function clearMask(lines: (HTMLElement | SVGElement)[]) {
  lines.forEach((line) => {
    line.style.removeProperty('mask-image')
    line.style.removeProperty('-webkit-mask-image')
    line.style.removeProperty('mask-size')
    line.style.removeProperty('-webkit-mask-size')
  })
}

function showWithReflection(session: Session, start: number) {
  const lines = findAll('[data-reveal="line"]')
  setMask(lines)
  drawMoon(0)

  const moon = findAll('[data-reveal="moon"]').map((element) =>
    session.play(element, [{ opacity: 0 }, { opacity: 1 }], {
      duration: RevealTiming.ENTER_MS,
      delay: start,
    }),
  )
  const texts = lines.map((element, index) =>
    session.play(
      element,
      [
        { opacity: 0, maskPosition: '100% 0', webkitMaskPosition: '100% 0', translate: '0 8px' },
        { opacity: 1, offset: 0.5 },
        { opacity: 1, maskPosition: '0 0', webkitMaskPosition: '0 0', translate: '0 0' },
      ],
      {
        duration: RevealTiming.ENTER_MS,
        delay: start + RevealTiming.GAP_MS + index * RevealTiming.LINE_STEP_MS,
        easing,
      },
    ),
  )
  const water = session
    .play(document.body, [], { duration: start })
    .then(() => session.tween(RevealTiming.REFLECTION_MS, drawMoon))

  return Promise.all([...moon, ...texts, water])
}

function showWithMist(session: Session, start: number) {
  const elements = [...findAll('[data-reveal="moon"]'), ...findAll('[data-reveal="line"]')]

  return Promise.all(
    elements.map((element, index) =>
      session.play(
        element,
        [
          { opacity: 0, filter: 'blur(12px)' },
          { opacity: 1, filter: 'blur(0px)' },
        ],
        {
          duration: RevealTiming.MIST_MS,
          delay: start + index * RevealTiming.MIST_STEP_MS,
          easing,
        },
      ),
    ),
  )
}

function showArchive(session: Session, start: number) {
  switch (revealStyle) {
    case RevealStyle.MIST:
      return showWithMist(session, start)
    case RevealStyle.REFLECTION:
      return showWithReflection(session, start)
  }
}

async function run(session: Session, room: HTMLElement, isReady: () => boolean) {
  const hint = room.querySelector('[data-hint]')

  do {
    await session.tween(RevealTiming.BOB_MS, (progress) => {
      liftBox(room, (1 - Math.cos(2 * Math.PI * progress)) / 2)
    })
  } while (!isReady() && session.isAlive())

  if (hint) {
    session.play(hint, [{ opacity: 1 }, { opacity: 0 }], { duration: RevealTiming.HINT_OUT_MS })
  }

  await session.tween(RevealTiming.UNFOLD_MS, (progress) => {
    openFlaps(room, RevealTiming.OPEN_DEG * (1 - (1 - progress) ** 3))
  })

  const dark = RevealTiming.PAUSE_MS + RevealTiming.UNFOLD_MS
  const stars = findAll('[data-reveal="stars"] > i').map((star, index) =>
    session.play(star, [{ filter: 'opacity(0)' }, { filter: 'opacity(1)' }], {
      duration: RevealTiming.STAR_MS,
      delay: dark + (index % RevealTiming.STAR_GROUPS) * RevealTiming.STAR_STEP_MS,
    }),
  )
  const sky = findAll('[data-reveal="veil"]').map((veil) =>
    session.play(veil, [{ opacity: 1 }, { opacity: 0 }], {
      duration: RevealTiming.SKY_MS,
      delay: dark + RevealTiming.SKY_DELAY_MS,
    }),
  )
  const textsStart = dark + RevealTiming.GAP_MS
  const after = findAll('[data-reveal="after"]').map((element) =>
    session.play(element, [{ filter: 'opacity(0)' }, { filter: 'opacity(1)' }], {
      duration: RevealTiming.UNFOLD_MS,
      delay: textsStart + RevealTiming.REFLECTION_MS,
    }),
  )
  const archive = showArchive(session, textsStart)
  const fade = session.play(room, [{ opacity: 1 }, { opacity: 0 }], {
    duration: RevealTiming.UNFOLD_MS,
    delay: RevealTiming.PAUSE_MS,
  })

  await Promise.all([fade, archive, ...stars, ...sky, ...after])
}

async function fadeOnly(session: Session, room: HTMLElement, isReady: () => boolean) {
  while (!isReady() && session.isAlive()) {
    await session.tween(RevealTiming.PAUSE_MS, () => {})
  }

  await session.play(room, [{ opacity: 1 }, { opacity: 0 }], { duration: RevealTiming.PAUSE_MS })
}

export function startEntrance() {
  if (prefersReducedMotion()) {
    return
  }

  const session = createSession()

  function restore() {
    clearMask(findAll('[data-reveal="line"]'))
    drawMoon(1)
  }

  showArchive(session, 0)
    .then(() => {
      if (!session.isAlive()) {
        return
      }

      restore()
      session.release()
    })
    .catch((error: Error) => {
      if (error.name !== 'AbortError') {
        console.warn(error)
      }
    })

  return () => {
    session.stop()
    restore()
  }
}

type RevealOptions = {
  room: HTMLElement
  reduced: boolean
  isReady: () => boolean
  onDone: () => void
}

export function startReveal({ room, reduced, isReady, onDone }: RevealOptions) {
  const session = createSession()
  let play = run

  if (reduced) {
    play = fadeOnly
  }

  openFlaps(room, 0)
  room.style.removeProperty('visibility')

  play(session, room, isReady)
    .then(() => {
      if (!session.isAlive()) {
        return
      }

      room.style.setProperty('visibility', 'hidden')
      clearMask(findAll('[data-reveal="line"]'))
      drawMoon(1)
      session.release()
      onDone()
    })
    .catch((error: Error) => {
      if (error.name === 'AbortError') {
        return
      }

      console.warn(error)
      onDone()
    })

  return () => {
    session.stop()
    clearMask(findAll('[data-reveal="line"]'))
    drawMoon(1)
  }
}
