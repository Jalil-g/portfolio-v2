import { haptic, keySound, toggleSound } from '../lib/sound'
import { useStore } from '../lib/store'

/** Mutes the keys. Just a speaker: its waves draw themselves in, or give way to a cross. */
export function SoundButton() {
  const muted = useStore((s) => s.muted)
  return (
    <button
      type="button"
      className="sound"
      onClick={toggleSound}
      onPointerDown={() => {
        keySound(true)
        haptic()
      }}
      aria-label="Key sounds"
      aria-pressed={!muted}
      title={muted ? 'Sound off (M)' : 'Sound on (M)'}
    >
      <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden>
        <path className="sound-body" d="M3 9.4v5.2h3.7l4.8 4.2V5.2L6.7 9.4z" />
        <path className="sound-wave" pathLength={1} d="M15 9.1a4.1 4.1 0 0 1 0 5.8" />
        <path className="sound-wave" pathLength={1} d="M17.9 6.2a8.2 8.2 0 0 1 0 11.6" />
        <path className="sound-cross" pathLength={1} d="M15.6 9.4l5.2 5.2" />
        <path className="sound-cross" pathLength={1} d="M20.8 9.4l-5.2 5.2" />
      </svg>
    </button>
  )
}
