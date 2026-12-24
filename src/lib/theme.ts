import { store, type Theme } from './store'

/** Browser bar colour per theme; matches --bg in index.css. */
const BAR = { dark: '#050505', light: '#eceef1' }

/** The key goes down first, then the circle opens from it. */
const PRESS_MS = 90
const OPEN_MS = 1050

export type Point = { x: number; y: number }

let locateKey = (): Point => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 })

/** Whichever keyboard is showing says where its theme key is on the page. */
export function setThemeKeyLocator(locate: () => Point) {
  locateKey = locate
}

/** What the visitor asked for last. The page gets there when the circle is done. */
let wanted: Theme = store.get().theme

/** The circle the new theme opens in: its middle, its final size, and what moves it. */
let circle: (Point & { radius: number; anim: Animation }) | null = null

/** Has the circle reached this point of the page, and gone at least `margin` pixels past it? */
export function circlePassed(p: Point, margin: number) {
  if (!circle) return false
  const open = circle.anim.effect?.getComputedTiming().progress ?? 0
  return Math.hypot(p.x - circle.x, p.y - circle.y) + margin < circle.radius * open
}

/**
 * Switch between dark and light. The new theme opens as a circle from the theme key until it
 * covers the page. Browsers that cannot do that, and visitors who ask for less motion, just switch.
 */
export function toggleTheme() {
  wanted = wanted === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('theme', wanted)
  } catch {
    /* storage unavailable: the choice lasts until the page is closed */
  }

  if (circle) {
    // Pressed again while it is moving: send it back the way it came.
    circle.anim.reverse()
  } else if (!store.get().switching) {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !('startViewTransition' in document)) return settle()
    store.set({ switching: true })
    window.setTimeout(start, PRESS_MS)
  }
}

function start() {
  // Pressed twice in a blink: nothing to change.
  if (wanted === store.get().theme) return settle()
  document.documentElement.dataset.switching = ''
  const transition = document.startViewTransition(() => paint(wanted))
  transition.ready.then(
    () => (wanted === store.get().theme ? open() : transition.skipTransition()),
    () => {
      /* skipped, for example in a background tab: `finished` still settles it */
    },
  )
  transition.finished.then(settle, settle)
}

function open() {
  const root = document.documentElement
  const { x, y } = locateKey()
  // Far enough to reach the corner furthest from the key.
  const radius = Math.hypot(Math.max(x, root.clientWidth - x), Math.max(y, root.clientHeight - y))
  const anim = root.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    {
      duration: OPEN_MS,
      // A sine: it eases away from the key, never rushes, and eases out at the corners.
      easing: 'cubic-bezier(0.37, 0, 0.63, 1)',
      fill: 'both',
      pseudoElement: '::view-transition-new(page)',
    },
  )
  // If it was sent back, the page underneath has to be the old theme again before the circle goes.
  anim.onfinish = () => paint(wanted)
  circle = { x, y, radius, anim }
  keepSteady(anim)
  // The browser's own bars change colour about when the circle reaches the edge of the screen.
  window.setTimeout(() => paintBar(wanted), OPEN_MS * 0.55)
}

/**
 * The first time a browser draws the circle, it stops here and there to build the graphics code for
 * it. After such a stop, go on from where the circle was, so that it waits instead of jumping.
 */
function keepSteady(anim: Animation) {
  // When the last frame was drawn, and how far the circle had come in it.
  let last = performance.now()
  let seen = 0
  // On a device that is slow all the way through, being on time matters more.
  let patience = 600
  const check = (now: number) => {
    if (circle?.anim !== anim) return
    const late = Math.min(now - last - 34, patience)
    if (late > 0) {
      anim.currentTime = seen + (now - last - late) * anim.playbackRate
      patience -= late
    }
    seen = Number(anim.currentTime)
    last = now
    requestAnimationFrame(check)
  }
  requestAnimationFrame(check)
}

/** Everything back to normal, in the theme that was asked for last. */
function settle() {
  circle = null
  delete document.documentElement.dataset.switching
  paint(wanted)
  paintBar(wanted)
  store.set({ switching: false })
}

function paint(theme: Theme) {
  document.documentElement.dataset.theme = theme
  store.set({ theme })
}

function paintBar(theme: Theme) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme])
}
