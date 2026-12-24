import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { haptic, keySound } from '../lib/sound'

type Common = {
  size?: 'sm' | 'md'
  /** Colours the icon like the 3D key that does the same. */
  tint?: 'hire' | 'linkedin' | 'resume'
  children: ReactNode
}

type AsButton = Common & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>
type AsLink = Common & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>

/** A thin, flat key like the ones on a laptop, for links and buttons in the UI. */
export function Button({ size = 'md', tint, children, ...rest }: AsButton | AsLink) {
  const common = {
    className: `btn btn-${size}`,
    'data-tint': tint,
    onPointerDown: () => {
      keySound(true)
      haptic()
    },
    onPointerUp: () => keySound(false),
  }
  if (rest.href !== undefined) {
    return (
      <a {...rest} {...common}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" {...rest} {...common}>
      {children}
    </button>
  )
}
