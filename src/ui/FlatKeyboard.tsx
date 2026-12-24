import { useEffect, useRef, type CSSProperties } from 'react'
import { trigger } from '../keyboard/actions'
import { hintFor, KEY_COLORS, KEYS, LAYOUTS, type KeyDef, type LayoutName } from '../keyboard/keys'
import { store, useStore, type Theme } from '../lib/store'
import { setThemeKeyLocator } from '../lib/theme'
import { Icon } from './Icon'
import { Keycap } from './Keycap'

/** Plain HTML keyboard for browsers without WebGL. Same keys, same layouts. */
export function FlatKeyboard({ layout }: { layout: LayoutName }) {
  const { cols, rows, slots } = LAYOUTS[layout]
  const pressed = useStore((s) => s.pressed)
  const theme = useStore((s) => s.theme)

  const board = useRef<HTMLDivElement>(null!)

  useEffect(() => {
    store.set({ ready: true })
    // The new theme opens as a circle from the middle of the theme key.
    setThemeKeyLocator(() => {
      const box = board.current.children[KEYS.findIndex((k) => k.id === 'theme')].getBoundingClientRect()
      return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
    })
  }, [])

  return (
    <div ref={board} className="flat-kb" style={{ '--cols': cols, '--rows': rows } as CSSProperties}>
      {KEYS.map((k) => {
        const s = slots[k.id]
        const { color, ink } = k.id === 'theme' && theme === 'light' ? KEY_COLORS.themeNight : k
        return (
          <Keycap
            key={k.id}
            color={color}
            ink={ink}
            className={pressed[k.id] ? 'is-down' : ''}
            style={{ gridColumn: `${s.x + 1} / span ${s.w}`, gridRow: `${s.y + 1} / span ${s.h}` }}
            aria-label={hintFor(k, theme)}
            onMouseEnter={() => store.set({ hovered: k.id })}
            onMouseLeave={() => store.set({ hovered: null })}
            onClick={() => trigger(k.id)}
          >
            <Legend k={k} theme={theme} />
          </Keycap>
        )
      })}
    </div>
  )
}

function Legend({ k, theme }: { k: KeyDef; theme: Theme }) {
  if (k.id === 'github') return <Icon name="github" size={26} />
  if (k.id === 'theme') return <Icon name={theme === 'light' ? 'moon' : 'sun'} size={24} />
  if (k.id === 'hire')
    return (
      <>
        {k.label} <Icon name="enter" size={18} />
      </>
    )
  return <span className={k.label?.length === 1 ? 'flat-letter' : ''}>{k.label}</span>
}
