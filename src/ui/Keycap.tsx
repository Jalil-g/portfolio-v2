import type { ButtonHTMLAttributes, CSSProperties } from 'react'
import { haptic, keySound } from '../lib/sound'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { color: string; ink: string }

/** An HTML keycap that matches the 3D keys, for the keyboard shown without WebGL. */
export function Keycap({ color, ink, children, className = '', style, ...rest }: Props) {
  return (
    <button
      type="button"
      {...rest}
      className={`kc ${className}`}
      style={{ '--kc': color, '--kc-ink': ink, ...style } as CSSProperties}
      onPointerDown={() => {
        keySound(true)
        haptic()
      }}
      onPointerUp={() => keySound(false)}
    >
      <span className="kc-top">{children}</span>
    </button>
  )
}
