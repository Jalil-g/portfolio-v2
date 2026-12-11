// Architecture drawings used as project covers. Plain SVG on a viewBox, so they
// scale with the card; colours follow the site palette (orange = blocked,
// green = allowed, mint = the learning path).

type Tone = 'base' | 'block' | 'allow' | 'learn' | 'muted'

const TONES: Record<Tone, { fill: string; stroke: string; title: string }> = {
  base: { fill: 'rgba(12,13,14,0.78)', stroke: 'rgba(255,255,255,0.22)', title: '#f2f0ea' },
  block: { fill: 'rgba(60,24,8,0.85)', stroke: '#ff9a55', title: '#ffd9bf' },
  allow: { fill: 'rgba(10,40,26,0.85)', stroke: '#6fd3a0', title: '#d6f5e4' },
  learn: { fill: 'rgba(10,34,30,0.85)', stroke: '#9ff0d4', title: '#e2fbf2' },
  muted: { fill: 'rgba(12,13,14,0.5)', stroke: 'rgba(255,255,255,0.14)', title: '#a3a19b' },
}

const INK = { allow: '#6fd3a0', block: '#ff9a55', learn: '#9ff0d4', base: 'rgba(255,255,255,0.55)' }
type Ink = keyof typeof INK

function Markers({ id }: { id: string }) {
  return (
    <defs>
      {(Object.keys(INK) as Ink[]).map((k) => (
        <marker
          key={k}
          id={`${id}-${k}`}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill={INK[k]} />
        </marker>
      ))}
    </defs>
  )
}

function Node(props: {
  x: number
  y: number
  w: number
  h?: number
  title: string
  sub?: string
  tone?: Tone
  size?: number
}) {
  const { x, y, w, h = 50, title, sub, tone = 'base', size = 14 } = props
  const t = TONES[tone]
  const cx = x + w / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={t.fill} stroke={t.stroke} strokeWidth={1.2} />
      <text
        x={cx}
        y={sub ? y + h / 2 - 3 : y + h / 2 + size * 0.35}
        textAnchor="middle"
        fill={t.title}
        fontSize={size}
        fontWeight={650}
      >
        {title}
      </text>
      {sub && (
        <text x={cx} y={y + h / 2 + size * 0.95} textAnchor="middle" fill="#cbc8c1" fontSize={size * 0.76}>
          {sub}
        </text>
      )}
    </g>
  )
}

function Arrow({ d, id, ink = 'base', dashed }: { d: string; id: string; ink?: Ink; dashed?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={INK[ink]}
      strokeWidth={1.6}
      strokeDasharray={dashed ? '5 4' : undefined}
      strokeLinejoin="round"
      markerEnd={`url(#${id}-${ink})`}
    />
  )
}

function Label({ x, y, children, ink = 'base', anchor = 'middle' }: {
  x: number
  y: number
  children: string
  ink?: Ink
  anchor?: 'start' | 'middle' | 'end'
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={ink === 'base' ? '#cbc8c1' : INK[ink]} fontSize={11} fontWeight={550}>
      {children}
    </text>
  )
}

/** Immune Harness: every tool call goes through the gateway; Jev's blocks teach new policies. */
export function ImmuneDiagram() {
  const id = 'ih'
  return (
    <svg
      className="diagram"
      viewBox="0 0 600 400"
      role="img"
      aria-label="Immune Harness architecture: an agent's tool call goes to the gateway, which checks policy memory. A match is blocked from memory without an LLM call. A miss goes to Jev for a risk score: low risk is allowed, high risk is blocked and becomes an incident. The Architect drafts a rule, the Compiler replays it against benign traffic, and the new policy version is hot-reloaded into every gateway."
      fontFamily="Inter Variable, Inter, system-ui, sans-serif"
    >
      <Markers id={id} />

      {/* Row 1: request path */}
      <Node x={20} y={40} w={110} title="Agent" sub="tool call" />
      <Node x={170} y={40} w={120} title="Gateway" sub="FastAPI" />
      <Node x={330} y={40} w={120} title="Policy memory" sub="MongoDB Atlas" />
      <Node x={502} y={40} w={88} title="Blocked" sub="from memory" tone="block" size={13} />
      <Arrow id={id} d="M130 65 H166" />
      <Arrow id={id} d="M290 65 H326" />
      <Arrow id={id} ink="block" d="M450 65 H498" />
      <Label x={476} y={56} ink="block">
        match
      </Label>

      {/* Row 2: Jev decides on a miss */}
      <Node x={330} y={160} w={120} title="Jev" sub="risk score" />
      <Node x={170} y={160} w={120} title="Allowed" sub="tool runs" tone="allow" />
      <Node x={502} y={160} w={88} title="Blocked" sub="incident" tone="block" size={13} />
      <Arrow id={id} d="M420 90 V156" />
      <Label x={426} y={128} anchor="start">
        miss
      </Label>
      <Arrow id={id} ink="allow" d="M330 185 H294" />
      <Label x={312} y={176} ink="allow">
        ≤ 0.8
      </Label>
      <Arrow id={id} ink="block" d="M450 185 H498" />
      <Label x={476} y={176} ink="block">
        {'> 0.8'}
      </Label>

      {/* Row 3: the immune loop writes a new policy version */}
      <Node x={502} y={280} w={88} title="Architect" sub="drafts rule" tone="learn" size={13} />
      <Node x={330} y={280} w={120} title="Compiler" sub="replays benign traffic" tone="learn" />
      <Node x={170} y={280} w={120} title="Policy v2" sub="0 false positives" tone="learn" />
      <Arrow id={id} ink="learn" d="M546 210 V276" />
      <Arrow id={id} ink="learn" d="M502 305 H454" />
      <Arrow id={id} ink="learn" d="M330 305 H294" />
      <Arrow id={id} ink="learn" dashed d="M170 305 H75 V125 H360 V94" />
      <Label x={80} y={345} ink="learn" anchor="start">
        change stream hot-reloads every gateway
      </Label>
      <path d="M75 330 V318" stroke={INK.learn} strokeWidth={1.2} strokeDasharray="3 3" />
    </svg>
  )
}

/** Context management: a cheap gate decides which messages reach the rule extractor. */
export function ContextDiagram() {
  const id = 'cm'
  return (
    <svg
      className="diagram"
      viewBox="0 0 400 250"
      role="img"
      aria-label="Context management architecture: each user message is scored by the Jev gate. Messages below the threshold skip the extractor, saving 27% of calls. The rest go to the extractor LLM, which writes standing rules into a registry that survives compaction and is re-injected into the compacted context."
      fontFamily="Inter Variable, Inter, system-ui, sans-serif"
    >
      <Markers id={id} />

      <Node x={14} y={26} w={96} h={48} title="Message" sub="every user turn" size={13} />
      <Node x={150} y={26} w={100} h={48} title="Jev gate" sub="score ≥ τ ?" size={13} tone="learn" />
      <Node x={290} y={26} w={96} h={48} title="Extractor" sub="LLM call" size={13} />
      <Arrow id={id} d="M110 50 H146" />
      <Arrow id={id} ink="learn" d="M250 50 H286" />
      <Label x={268} y={42} ink="learn">
        yes
      </Label>

      <Node x={150} y={112} w={100} h={48} title="Skip" sub="27% fewer calls" size={13} tone="muted" />
      <Node x={290} y={112} w={96} h={48} title="Rule registry" sub="0.976 recall" size={13} tone="allow" />
      <Arrow id={id} d="M200 74 V108" />
      <Label x={206} y={95} anchor="start">
        no
      </Label>
      <Arrow id={id} ink="allow" d="M338 74 V108" />

      <Node x={14} y={190} w={372} h={42} title="Compacted context + rules re-injected" size={13} />
      <Arrow id={id} dashed d="M62 74 V186" />
      <Label x={68} y={135} anchor="start">
        summarized
      </Label>
      <Arrow id={id} ink="allow" d="M338 160 V186" />
    </svg>
  )
}
