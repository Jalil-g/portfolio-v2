import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { CanvasTexture, Color, MeshBasicMaterial, MeshStandardMaterial, type Group, type Mesh } from 'three'
import { store, tap } from '../lib/store'
import { DIM, frameGeometry, trayGeometry } from './geometry'
import { Key } from './Key'
import { KEYS, LAYOUTS, type KeyId, type LayoutName } from './keys'
import { live } from './live'

const INTRO_TYPING: KeyId[] = ['j', 'a', 'l1', 'i', 'l2']

/** Case and key-well colours per theme: graphite in the dark, brushed aluminium in the light. */
const CASE = { dark: new Color('#50555c'), light: new Color('#c4c9d0') }
const TRAY = { dark: new Color('#070708'), light: new Color('#24262b') }

type Props = { layout: LayoutName; touch: boolean; reducedMotion: boolean }

export function Keyboard({ layout: name, touch, reducedMotion }: Props) {
  const layout = LAYOUTS[name]
  const group = useRef<Group>(null!)
  const frame = useRef<Mesh>(null!)
  const tray = useRef<Mesh>(null!)
  const built = useRef({ w: 0, d: 0 })
  const shadow = useRef<Mesh>(null!)
  /** Time spent holding still for theme changes, so the float picks up where it stopped. */
  const held = useRef(0)
  const clock = useThree((s) => s.clock)
  const introAt = useMemo(() => clock.elapsedTime + 0.15, [clock])

  const frameMat = useMemo(
    () => new MeshStandardMaterial({ color: '#50555c', metalness: 0.85, roughness: 0.3 }),
    [],
  )
  const trayMat = useMemo(() => new MeshStandardMaterial({ color: '#070708', roughness: 0.9 }), [])
  const shadowMat = useMemo(
    () => new MeshBasicMaterial({ map: shadowTexture(), transparent: true, opacity: 0, depthWrite: false, toneMapped: false }),
    [],
  )
  // Drop keys in reading order: back row first, left to right.
  const order = useMemo(() => {
    const slots = LAYOUTS[name].slots
    const sorted = [...KEYS].sort((a, b) => slots[a.id].y - slots[b.id].y || slots[a.id].x - slots[b.id].x)
    return Object.fromEntries(sorted.map((k, i) => [k.id, i])) as Record<KeyId, number>
    // Only the first layout decides the intro order.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Once mounted (font loaded), tell the UI and type the name as a hello.
  useEffect(() => {
    live.w = layout.cols
    live.d = layout.rows
    store.set({ ready: true })
    const start = reducedMotion ? 300 : 1100
    const timers = INTRO_TYPING.map((id, i) =>
      window.setTimeout(() => {
        tap(id, 110)
        store.set({ typed: 'jalil'.slice(0, i + 1), typedAt: performance.now() })
      }, start + i * 150),
    )
    timers.push(window.setTimeout(() => store.set({ typed: '' }), start + 5 * 150 + 1800))
    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useFrame((state, dt) => {
    // Grow or shrink the case with the layout.
    const k = 1 - Math.exp(-dt * 7)
    live.w += (layout.cols - live.w) * k
    live.d += (layout.rows - live.d) * k
    if (Math.abs(live.w - layout.cols) < 0.002) live.w = layout.cols
    if (Math.abs(live.d - layout.rows) < 0.002) live.d = layout.rows
    const b = built.current
    if (Math.abs(b.w - live.w) > 0.004 || Math.abs(b.d - live.d) > 0.004) {
      frame.current.geometry.dispose()
      frame.current.geometry = frameGeometry(live.w, live.d)
      tray.current.geometry.dispose()
      tray.current.geometry = trayGeometry(live.w, live.d)
      b.w = live.w
      b.d = live.d
    }

    const { theme, switching } = store.get()
    frameMat.color.copy(CASE[theme])
    // Less mirror-like in the light, so the sides do not turn black.
    frameMat.metalness = theme === 'light' ? 0.35 : 0.85
    trayMat.color.copy(TRAY[theme])
    // On a dark page a shadow cannot be seen. Drawn all the same, so it is ready when it is needed.
    shadowMat.opacity = theme === 'light' ? 0.5 : 0
    const pad = (DIM.trayInset + DIM.rim) * 2
    shadow.current.scale.set((live.w + pad) / SHADOW_BOX, (live.d + pad) / SHADOW_BOX, 1)

    // Gentle float, and lean toward the cursor on desktop. Both stop while the theme changes: outside
    // the circle is a still picture, and the two have to line up along its edge.
    const g = group.current
    if (reducedMotion) return
    if (switching) {
      held.current += dt
      return
    }
    const t = state.clock.elapsedTime - held.current
    const px = touch ? 0 : state.pointer.x
    const py = touch ? 0 : state.pointer.y
    const e = 1 - Math.exp(-dt * 3)
    g.rotation.y += (px * 0.08 - g.rotation.y) * e
    g.rotation.x += (-py * 0.05 - g.rotation.x) * e
    g.position.y = Math.sin(t * 0.9) * 0.035
  })

  return (
    <>
      <mesh ref={shadow} material={shadowMat} position={[0.3, -0.62, 0.3]} rotation-x={-Math.PI / 2} raycast={() => null}>
        <planeGeometry />
      </mesh>
      <group ref={group}>
        <mesh ref={frame} material={frameMat} castShadow receiveShadow />
        <mesh ref={tray} material={trayMat} receiveShadow />
        {KEYS.map((def) => (
          <Key
            key={def.id}
            def={def}
            slot={layout.slots[def.id]}
            from={layout.slots.theme}
            cols={layout.cols}
            rows={layout.rows}
            order={order[def.id]}
            introAt={introAt}
            showCorners={!touch}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>
    </>
  )
}

/** Share of the shadow texture's width the solid part covers; the rest is blur. */
const SHADOW_BOX = 0.62

/** A soft dark rectangle, drawn once and stretched to the size of the case. */
function shadowTexture() {
  const size = 256
  const box = size * SHADOW_BOX
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  // Draw the box off-canvas and keep only its blurred shadow.
  g.shadowColor = 'rgba(28,32,44,1)'
  g.shadowBlur = size * 0.16
  g.shadowOffsetX = size * 2
  g.fillRect((size - box) / 2 - size * 2, (size - box) / 2, box, box)
  return new CanvasTexture(c)
}
