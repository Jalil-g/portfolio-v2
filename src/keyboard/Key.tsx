import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree, type RootState, type ThreeEvent } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import {
  Color,
  DoubleSide,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Vector3,
  type Group,
  type Mesh,
  type Object3D,
} from 'three'
import { setPressed, store, useStore } from '../lib/store'
import { haptic, keySound } from '../lib/sound'
import { circlePassed, setThemeKeyLocator, type Point } from '../lib/theme'
import { trigger } from './actions'
import { DIM, keycapGeometry, ringGeometry } from './geometry'
import { iconGeometry } from './icons'
import { KEY_COLORS, type IconName, type KeyDef, type Slot } from './keys'

export const FONT = '/fonts/inter-latin-700-normal.woff'
export const GLYPHS = 'JALIProjectsResumeAboutHirMein?GNRT'

const noRaycast = () => null

/** Accent orange, shared with the Hire key and the UI focus styles. */
const FOCUS_COLOR = '#f2701b'
/** Cap lift while hovered by the pointer, and while focused with Tab. */
const LIFT_HOVER = 0.035
const LIFT_FOCUS = 0.08
const WHITE = new Color('#ffffff')
/** The theme switch's cap: sunny yellow in the dark theme, night blue in the light one. */
const SWITCH = { dark: new Color(KEY_COLORS.theme.color), light: new Color(KEY_COLORS.themeNight.color) }
/**
 * The focus ring floats just above the neighbouring caps' tops. Down on the
 * tray it would sit in the 0.1 gap, which the caps in front hide from the
 * isometric camera; up here the caps have tapered and the gap is wide open.
 */
const RING_Y = DIM.capBase + DIM.capH + 0.02

/**
 * As a new theme's circle passes a key, the key floats up and settles again: pushed toward `lift`
 * for `push` seconds by a spring too soft to bounce, leaning a little away from the theme key.
 */
const WAVE = { lift: 0.38, push: 0.2, lean: 0.35 }

const v = new Vector3()

/** Where a point of an object is on the page, in CSS pixels. */
function onPage(o: Object3D, y: number, { camera, size }: Pick<RootState, 'camera' | 'size'>): Point {
  o.localToWorld(v.set(0, y, 0)).project(camera)
  return { x: size.left + ((v.x + 1) / 2) * size.width, y: size.top + ((1 - v.y) / 2) * size.height }
}

type Props = {
  def: KeyDef
  slot: Slot
  /** Slot of the theme key, where a change of theme starts from. */
  from: Slot
  cols: number
  rows: number
  /** Order in the intro drop. */
  order: number
  introAt: number
  showCorners: boolean
  reducedMotion: boolean
}

export function Key({ def, slot, from, cols, rows, order, introAt, showCorners, reducedMotion }: Props) {
  const root = useRef<Group>(null!)
  const cap = useRef<Group>(null!)
  const isSwitch = def.id === 'theme'

  const target = { x: slot.x + slot.w / 2 - cols / 2, z: slot.y + slot.h / 2 - rows / 2 }
  // Animation state lives in a ref so re-renders never reset it.
  const anim = useRef({
    x: target.x,
    z: target.z,
    fromX: target.x,
    fromZ: target.z,
    toX: target.x,
    toZ: target.z,
    moveStart: -1,
    dropY: reducedMotion ? 0 : 5,
    dropV: 0,
    press: 0,
    hover: 0,
    focus: 0,
    /** Theme change: has the circle passed this key yet, and the key's ride on the wave behind it. */
    passed: false,
    /** Seconds left of the push. Not a time to stop at: the scene's clock restarts after every pause. */
    push: 0,
    waveY: 0,
    waveV: 0,
  })

  const geo = keycapGeometry(slot.w - DIM.gap, slot.h - DIM.gap)
  const ring = ringGeometry(slot.w - DIM.gap, slot.h - DIM.gap)
  const isLetter = def.action.type === 'letter'
  const material = useMemo(() => {
    const m = new MeshStandardMaterial({
      color: def.color,
      roughness: isLetter ? 0.55 : 0.42,
      metalness: 0,
    })
    // Hover glow: a little of the cap's own colour, lifted toward white.
    m.emissive = new Color(def.color).lerp(WHITE, 0.5)
    m.emissiveIntensity = 0
    return m
  }, [def.color, isLetter])

  const ringMat = useMemo(
    () =>
      new MeshBasicMaterial({
        color: FOCUS_COLOR,
        toneMapped: false,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    [],
  )
  const ringMesh = useRef<Mesh>(null!)

  // The new theme opens as a circle from the middle of the theme key's cap.
  const get = useThree((s) => s.get)
  useEffect(() => {
    if (isSwitch) setThemeKeyLocator(() => onPage(cap.current, DIM.capH / 2, get()))
  }, [isSwitch, get])

  // Direction away from the theme key, one long; none for the theme key itself.
  const away = { x: target.x - from.x - from.w / 2 + cols / 2, z: target.z - from.y - from.h / 2 + rows / 2 }
  const far = Math.hypot(away.x, away.z) || 1

  useFrame((state, dt) => {
    const a = anim.current
    const t = state.clock.elapsedTime
    const s = store.get()

    // Layout change: glide to the new slot along a small hop.
    if (a.toX !== target.x || a.toZ !== target.z) {
      a.fromX = a.x
      a.fromZ = a.z
      a.toX = target.x
      a.toZ = target.z
      a.moveStart = t + order * 0.025
    }
    let hop = 0
    if (a.moveStart >= 0) {
      const p = Math.min(1, Math.max(0, (t - a.moveStart) / 0.55))
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
      a.x = a.fromX + (a.toX - a.fromX) * e
      a.z = a.fromZ + (a.toZ - a.fromZ) * e
      hop = Math.sin(p * Math.PI) * 0.9
      if (p >= 1) a.moveStart = -1
    }

    // Intro: fall in with a little bounce, one key after another.
    const started = t >= introAt + order * 0.05
    root.current.visible = started || reducedMotion
    if (started && !reducedMotion) {
      const step = Math.min(dt, 1 / 30)
      a.dropV += (-a.dropY * 190 - a.dropV * 13) * step
      a.dropY += a.dropV * step
    }

    root.current.position.set(a.x, hop + a.dropY, a.z)

    // Theme change: the circle passes, and leaves a gentle wave in the keys.
    a.push -= dt
    if (!s.switching) a.passed = false
    else if (!a.passed && circlePassed(onPage(cap.current, 0, state), (slot.w / 2) * state.camera.zoom)) {
      a.passed = true
      a.push = WAVE.push
    }
    const step = Math.min(dt, 1 / 30)
    a.waveV += (((a.push > 0 ? WAVE.lift : 0) - a.waveY) * 90 - a.waveV * 19) * step
    a.waveY += a.waveV * step
    const lean = (WAVE.lean * a.waveY) / far
    cap.current.rotation.set(lean * away.z, 0, -lean * away.x)

    // The theme key stays down until the circle opening from it has cleared its edges.
    const down = !!s.pressed[def.id] || (isSwitch && s.switching && !a.passed)
    const hover = s.hovered === def.id
    const focused = hover && s.focused
    const goal = down ? -DIM.travel : focused ? LIFT_FOCUS : hover ? LIFT_HOVER : 0
    a.press += (goal - a.press) * (1 - Math.exp(-dt * (down ? 45 : 20)))
    cap.current.position.y = DIM.capBase + DIM.capH / 2 + a.press + a.waveY

    // Focus ring and hover glow ease in and out without re-rendering.
    const fade = 1 - Math.exp(-dt * 14)
    a.focus += ((focused ? 1 : 0) - a.focus) * fade
    if (a.focus < 0.002) a.focus = 0
    ringMat.opacity = a.focus
    ringMesh.current.visible = a.focus > 0
    a.hover += ((hover ? 1 : 0) - a.hover) * fade
    material.emissiveIntensity = a.hover * 0.08

    if (isSwitch) material.color.copy(SWITCH[s.theme])
  })

  const unhover = () => {
    if (store.get().hovered === def.id) store.set({ hovered: null, focused: false })
  }

  const handlers = {
    onPointerOver(e: ThreeEvent<PointerEvent>) {
      e.stopPropagation()
      store.set({ hovered: def.id, focused: false })
      document.body.style.cursor = 'pointer'
    },
    onPointerOut() {
      unhover()
      setPressed(def.id, false)
      document.body.style.cursor = ''
    },
    onPointerDown(e: ThreeEvent<PointerEvent>) {
      e.stopPropagation()
      setPressed(def.id, true)
      keySound(true, slot.w > 1)
      haptic()
    },
    onPointerUp(e: ThreeEvent<PointerEvent>) {
      // A finger lifting off never sends pointerout, so hover would stick.
      if (e.pointerType === 'touch') unhover()
      if (!store.get().pressed[def.id]) return
      setPressed(def.id, false)
      keySound(false, slot.w > 1)
    },
    onPointerCancel(e: ThreeEvent<PointerEvent>) {
      if (e.pointerType === 'touch') unhover()
      setPressed(def.id, false)
    },
    onClick(e: ThreeEvent<MouseEvent>) {
      e.stopPropagation()
      trigger(def.id)
    },
  }

  return (
    <group ref={root}>
      {/* Switch housing peeking out between the caps. */}
      <mesh position={[0, 0.07, 0]} castShadow raycast={noRaycast}>
        <boxGeometry args={[0.52, 0.14, 0.52]} />
        <meshStandardMaterial color="#161618" roughness={0.7} />
      </mesh>
      <mesh
        ref={ringMesh}
        geometry={ring}
        material={ringMat}
        position={[0, RING_Y, 0]}
        renderOrder={1}
        raycast={noRaycast}
      />
      <group ref={cap}>
        <mesh geometry={geo} material={material} castShadow receiveShadow {...handlers} />
        <Legend def={def} w={slot.w - DIM.gap} d={slot.h - DIM.gap} showCorners={showCorners} />
      </group>
    </group>
  )
}

function Legend({ def, w, d, showCorners }: { def: KeyDef; w: number; d: number; showCorners: boolean }) {
  const theme = useStore((s) => s.theme)
  const y = DIM.capH / 2 + 0.004
  const tw = w - DIM.taper * 2
  const td = d - DIM.taper * 2
  const wide = w > 1.2
  const letter = def.label?.length === 1
  const ink = def.id === 'theme' && theme === 'light' ? KEY_COLORS.themeNight.ink : def.ink

  const text = (content: string, size: number, x = 0, z = 0, opacity = 1) => (
    <Text
      font={FONT}
      characters={GLYPHS}
      fontSize={size}
      color={def.ink}
      fillOpacity={opacity}
      anchorX="center"
      anchorY="middle"
      position={[x, y, z]}
      rotation-x={-Math.PI / 2}
      letterSpacing={letter ? 0 : 0.01}
      raycast={noRaycast}
    >
      {content}
    </Text>
  )

  let main: ReactNode = null
  if (def.id === 'theme')
    main =
      theme === 'dark' ? (
        <Icon name="sun" size={0.44} y={y} color={ink} />
      ) : (
        <Icon name="moon" size={0.34} y={y} color={ink} />
      )
  else if (def.id === 'linkedin') main = text('in', 0.36, 0, 0.01)
  else if (letter) main = text(def.label!, 0.28)
  else if (def.id === 'hire') {
    main = (
      <>
        {text(def.label!, 0.19, -0.12)}
        <Icon name="enter" size={0.2} x={0.5} y={y} color={def.ink} />
      </>
    )
  } else if (def.label) main = text(def.label, wide ? 0.19 : 0.165)

  return (
    <group>
      {main}
      {def.id === 'github' && <Icon name="github" size={0.4} y={y} color={def.ink} />}
      {def.id === 'resume' && <Icon name="arrow" size={0.13} x={tw / 2 - 0.13} z={-td / 2 + 0.13} y={y} color={def.ink} opacity={0.7} />}
      {showCorners && def.corner && (
        <Text
          font={FONT}
          characters={GLYPHS}
          fontSize={0.1}
          color={ink}
          fillOpacity={0.55}
          anchorX="left"
          anchorY="top"
          position={[-tw / 2 + 0.09, y, -td / 2 + 0.08]}
          rotation-x={-Math.PI / 2}
          raycast={noRaycast}
        >
          {def.corner}
        </Text>
      )}
    </group>
  )
}

function Icon({
  name,
  size,
  x = 0,
  y,
  z = 0,
  color,
  opacity = 1,
}: {
  name: IconName
  size: number
  x?: number
  y: number
  z?: number
  color: string
  opacity?: number
}) {
  return (
    <mesh geometry={iconGeometry(name)} position={[x, y, z]} scale={size} raycast={noRaycast}>
      <meshBasicMaterial
        color={color}
        side={DoubleSide}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  )
}
