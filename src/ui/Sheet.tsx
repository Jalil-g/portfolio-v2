import { useEffect, useRef, useState, type ReactNode } from 'react'
import { goHome } from '../lib/router'
import { Button } from './Button'
import { Icon } from './Icon'

type Props = {
  id: string
  open: boolean
  /** Short name of the sheet. */
  title: string
  /** Visible heading; defaults to `title`. */
  heading?: ReactNode
  /** Large heading at the top of the page instead of a small one beside the back button. */
  page?: boolean
  children: ReactNode
}

/** Full-screen panel that slides over the keyboard. Esc is handled globally. */
export function Sheet({ id, open, title, heading, page = false, children }: Props) {
  const [mounted, setMounted] = useState(open)
  const [shown, setShown] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (open) {
      // Remember where focus was so closing the sheet can put it back.
      const active = document.activeElement
      returnTo.current = active instanceof HTMLElement && active !== document.body ? active : null
      setMounted(true)
      // Two frames so the enter transition starts from the hidden state.
      const raf = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)))
      return () => cancelAnimationFrame(raf)
    }
    setShown(false)
    const prev = returnTo.current
    returnTo.current = null
    if (prev?.isConnected) prev.focus({ preventScroll: true })
    const t = window.setTimeout(() => setMounted(false), 380)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    if (!shown) return
    scroller.current?.scrollTo(0, 0)
    headingRef.current?.focus({ preventScroll: true })
  }, [shown])

  if (!mounted) return null

  const headingEl = (
    <h2 id={`${id}-title`} ref={headingRef} tabIndex={-1}>
      {heading ?? title}
    </h2>
  )

  return (
    <div className={page ? 'sheet is-page' : 'sheet'} data-shown={shown} role="dialog" aria-modal="true" aria-labelledby={`${id}-title`}>
      <div className="sheet-scroll" ref={scroller}>
        <div className="sheet-inner">
          <div className="sheet-bar">
            <Button size="sm" onClick={goHome} aria-label="Back to the keyboard">
              <Icon name="back" size={15} />
              <span className="hover-only">esc</span>
              <span className="touch-only">back</span>
            </Button>
            {!page && headingEl}
          </div>
          {page && headingEl}
          {children}
        </div>
      </div>
    </div>
  )
}
