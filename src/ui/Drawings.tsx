// Pictures drawn in code for the projects that have no screenshot to show.
// Colours come from the page, so they follow the theme; orange marks the one thing that matters.

/* ---------- Box-and-arrow drawings ---------- */

type Tone = 'plain' | 'quiet' | 'accent' | 'good'

/** Pixel sizes for one version of a drawing. Each is drawn at its real size, so text stays readable on phones. */
type Plan = { w: number; h: number; x: number[]; y: number[]; bw: number; bh: number; title: number; sub: number }

function Box({ x, y, w, h, title, sub, tone = 'plain', plan }: {
  x: number
  y: number
  w: number
  h: number
  title: string
  sub?: string
  tone?: Tone
  plan: Plan
}) {
  const mid = y + h / 2
  return (
    <g data-tone={tone}>
      <rect className="dg-box" x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={8} />
      <text className="dg-title" x={x + w / 2} y={sub ? mid - 3 : mid + plan.title * 0.36} fontSize={plan.title}>
        {title}
      </text>
      {sub && (
        <text className="dg-sub" x={x + w / 2} y={mid + plan.sub + 2} fontSize={plan.sub}>
          {sub}
        </text>
      )}
    </g>
  )
}

/** A line with an arrowhead at its end. `dir` is the way it points. */
function Arrow({ d, to, dir, tone = 'plain', dashed }: {
  d: string
  to: [number, number]
  dir: 'right' | 'left' | 'down' | 'up'
  tone?: Tone
  dashed?: boolean
}) {
  const turn = { right: 0, down: 90, left: 180, up: 270 }[dir]
  return (
    <g data-tone={tone}>
      <path className="dg-line" d={d} strokeDasharray={dashed ? '4 4' : undefined} />
      <path className="dg-head" d="M-5.5 -3.5 L0 0 L-5.5 3.5" transform={`translate(${to[0]} ${to[1]}) rotate(${turn})`} />
    </g>
  )
}

function Note({ x, y, children, tone = 'plain', anchor = 'middle', size }: {
  x: number
  y: number
  children: string
  tone?: Tone
  anchor?: 'start' | 'middle' | 'end'
  size: number
}) {
  return (
    <text className="dg-note" data-tone={tone} x={x} y={y} fontSize={size} style={{ textAnchor: anchor }}>
      {children}
    </text>
  )
}

const CONTEXT: { wide: Plan; phone: Plan } = {
  wide: { w: 584, h: 344, x: [32, 224, 416], y: [36, 140, 252], bw: 136, bh: 56, title: 14, sub: 12 },
  phone: { w: 350, h: 266, x: [12, 126, 240], y: [26, 108, 198], bw: 98, bh: 48, title: 12.5, sub: 12 },
}

function ContextPlan({ plan }: { plan: Plan }) {
  const { x, y, bw, bh, sub } = plan
  const right = (i: number) => x[i] + bw
  const mid = (i: number) => x[i] + bw / 2
  const row1 = y[0] + bh / 2
  return (
    <>
      <Arrow d={`M${right(0)} ${row1} H${x[1] - 2}`} to={[x[1] - 2, row1]} dir="right" />
      <Arrow tone="accent" d={`M${right(1)} ${row1} H${x[2] - 2}`} to={[x[2] - 2, row1]} dir="right" />
      <Arrow d={`M${mid(1)} ${y[0] + bh} V${y[1] - 2}`} to={[mid(1), y[1] - 2]} dir="down" />
      <Arrow tone="accent" d={`M${mid(2)} ${y[0] + bh} V${y[1] - 2}`} to={[mid(2), y[1] - 2]} dir="down" />
      <Arrow tone="accent" d={`M${mid(2)} ${y[1] + bh} V${y[2] - 2}`} to={[mid(2), y[2] - 2]} dir="down" />
      <Arrow dashed d={`M${mid(0)} ${y[0] + bh} V${y[2] - 2}`} to={[mid(0), y[2] - 2]} dir="down" />
      {/* On phones the gap is too narrow for the word, so it sits above it. */}
      <Note tone="accent" x={(right(1) + x[2]) / 2} y={x[2] - right(1) > 24 ? row1 - 8 : y[0] - 6} size={sub}>
        yes
      </Note>
      <Note x={mid(1) + 8} y={(y[0] + bh + y[1]) / 2 + 4} anchor="start" size={sub}>
        no
      </Note>
      <Box plan={plan} x={x[0]} y={y[0]} w={bw} h={bh} title="Message" sub="every user turn" />
      <Box plan={plan} x={x[1]} y={y[0]} w={bw} h={bh} title="Jev gate" sub="score ≥ τ" tone="accent" />
      <Box plan={plan} x={x[2]} y={y[0]} w={bw} h={bh} title="Extractor" sub="LLM call" />
      <Box plan={plan} x={x[1]} y={y[1]} w={bw} h={bh} title="Skip" sub="27% fewer calls" tone="quiet" />
      <Box plan={plan} x={x[2]} y={y[1]} w={bw} h={bh} title="Rule registry" sub="0.976 recall" />
      <Box
        plan={plan}
        x={x[0]}
        y={y[2]}
        w={right(2) - x[0]}
        h={bh}
        title="Compacted context"
        sub="summary, with the rules put back in"
      />
    </>
  )
}

const IMMUNE: { wide: Plan; phone: Plan } = {
  wide: { w: 584, h: 344, x: [16, 164, 312, 460], y: [36, 144, 252], bw: 108, bh: 56, title: 14, sub: 12 },
  phone: { w: 350, h: 344, x: [12, 120, 228], y: [20, 104, 188, 272], bw: 94, bh: 48, title: 12, sub: 12 },
}

function ImmuneWide({ plan }: { plan: Plan }) {
  const { x, y, bw, bh, sub } = plan
  const right = (i: number) => x[i] + bw
  const mid = (i: number) => x[i] + bw / 2
  const row = y.map((v) => v + bh / 2)
  const loopY = (y[0] + bh + y[1]) / 2
  return (
    <>
      <Arrow d={`M${right(0)} ${row[0]} H${x[1] - 2}`} to={[x[1] - 2, row[0]]} dir="right" />
      <Arrow d={`M${right(1)} ${row[0]} H${x[2] - 2}`} to={[x[2] - 2, row[0]]} dir="right" />
      <Arrow tone="accent" d={`M${right(2)} ${row[0]} H${x[3] - 2}`} to={[x[3] - 2, row[0]]} dir="right" />
      <Arrow d={`M${mid(2) + 20} ${y[0] + bh} V${y[1] - 2}`} to={[mid(2) + 20, y[1] - 2]} dir="down" />
      <Arrow d={`M${x[2]} ${row[1]} H${right(1) + 2}`} to={[right(1) + 2, row[1]]} dir="left" />
      <Arrow tone="accent" d={`M${right(2)} ${row[1]} H${x[3] - 2}`} to={[x[3] - 2, row[1]]} dir="right" />
      <Arrow tone="good" d={`M${mid(3)} ${y[1] + bh} V${y[2] - 2}`} to={[mid(3), y[2] - 2]} dir="down" />
      <Arrow tone="good" d={`M${x[3]} ${row[2]} H${right(2) + 2}`} to={[right(2) + 2, row[2]]} dir="left" />
      <Arrow tone="good" d={`M${x[2]} ${row[2]} H${right(1) + 2}`} to={[right(1) + 2, row[2]]} dir="left" />
      <Arrow
        tone="good"
        dashed
        d={`M${x[1]} ${row[2]} H${x[0] + 16} V${loopY} H${mid(2) - 20} V${y[0] + bh + 2}`}
        to={[mid(2) - 20, y[0] + bh + 2]}
        dir="up"
      />
      <Note tone="accent" x={(right(2) + x[3]) / 2} y={row[0] - 8} size={sub}>
        hit
      </Note>
      <Note x={mid(2) + 28} y={loopY + 4} anchor="start" size={sub}>
        miss
      </Note>
      <Note tone="accent" x={(right(2) + x[3]) / 2} y={row[1] - 8} size={sub}>
        &gt;0.8
      </Note>
      <Note x={(right(1) + x[2]) / 2} y={row[1] - 8} size={sub}>
        ≤0.8
      </Note>
      <Note tone="good" x={x[0] + 26} y={row[1] + 28} anchor="start" size={sub}>
        reloads in
      </Note>
      <Note tone="good" x={x[0] + 26} y={row[1] + 44} anchor="start" size={sub}>
        every gateway
      </Note>
      <Box plan={plan} x={x[0]} y={y[0]} w={bw} h={bh} title="Agent" sub="tool call" />
      <Box plan={plan} x={x[1]} y={y[0]} w={bw} h={bh} title="Gateway" sub="FastAPI" />
      <Box plan={plan} x={x[2]} y={y[0]} w={bw} h={bh} title="Policy memory" sub="MongoDB Atlas" />
      <Box plan={plan} x={x[3]} y={y[0]} w={bw} h={bh} title="Blocked" sub="from memory" tone="accent" />
      <Box plan={plan} x={x[1]} y={y[1]} w={bw} h={bh} title="Allowed" sub="tool runs" />
      <Box plan={plan} x={x[2]} y={y[1]} w={bw} h={bh} title="Jev" sub="risk score" />
      <Box plan={plan} x={x[3]} y={y[1]} w={bw} h={bh} title="Blocked" sub="new attack" tone="accent" />
      <Box plan={plan} x={x[1]} y={y[2]} w={bw} h={bh} title="New policy" sub="0 false positives" tone="good" />
      <Box plan={plan} x={x[2]} y={y[2]} w={bw} h={bh} title="Compiler" sub="replays traffic" tone="good" />
      <Box plan={plan} x={x[3]} y={y[2]} w={bw} h={bh} title="Architect" sub="drafts a rule" tone="good" />
    </>
  )
}

function ImmunePhone({ plan }: { plan: Plan }) {
  const { x, y, bw, bh, sub } = plan
  const right = (i: number) => x[i] + bw
  const mid = (i: number) => x[i] + bw / 2
  const row = y.map((v) => v + bh / 2)
  const edge = right(2) + 14
  return (
    <>
      <Arrow d={`M${right(0)} ${row[0]} H${x[1] - 2}`} to={[x[1] - 2, row[0]]} dir="right" />
      <Arrow d={`M${right(1)} ${row[0]} H${x[2] - 2}`} to={[x[2] - 2, row[0]]} dir="right" />
      <Arrow d={`M${mid(2)} ${y[0] + bh} V${y[1] - 2}`} to={[mid(2), y[1] - 2]} dir="down" />
      <Arrow d={`M${x[2]} ${row[1]} H${right(1) + 2}`} to={[right(1) + 2, row[1]]} dir="left" />
      <Arrow tone="accent" d={`M${mid(2)} ${y[1] + bh} V${y[2] - 2}`} to={[mid(2), y[2] - 2]} dir="down" />
      <Arrow
        tone="accent"
        d={`M${right(2)} ${row[0]} H${edge} V${row[2]} H${right(2) + 2}`}
        to={[right(2) + 2, row[2]]}
        dir="left"
      />
      <Arrow tone="good" d={`M${mid(2)} ${y[2] + bh} V${y[3] - 2}`} to={[mid(2), y[3] - 2]} dir="down" />
      <Arrow tone="good" d={`M${x[2]} ${row[3]} H${right(1) + 2}`} to={[right(1) + 2, row[3]]} dir="left" />
      <Arrow tone="good" d={`M${x[1]} ${row[3]} H${right(0) + 2}`} to={[right(0) + 2, row[3]]} dir="left" />
      <Arrow
        tone="good"
        dashed
        d={`M${x[0] + 16} ${y[3]} V${y[0] + bh + 18} H${x[2] + 16} V${y[0] + bh + 2}`}
        to={[x[2] + 16, y[0] + bh + 2]}
        dir="up"
      />
      <Note x={mid(2) + 8} y={(y[0] + bh + y[1]) / 2 + 4} anchor="start" size={sub}>
        miss
      </Note>
      <Note tone="accent" x={mid(2) - 8} y={(y[1] + bh + y[2]) / 2 + 4} anchor="end" size={sub}>
        risk &gt;0.8
      </Note>
      <Note tone="good" x={x[0] + 26} y={row[2] - 4} anchor="start" size={sub}>
        reloads in
      </Note>
      <Note tone="good" x={x[0] + 26} y={row[2] + 11} anchor="start" size={sub}>
        every gateway
      </Note>
      <Box plan={plan} x={x[0]} y={y[0]} w={bw} h={bh} title="Agent" sub="tool call" />
      <Box plan={plan} x={x[1]} y={y[0]} w={bw} h={bh} title="Gateway" sub="FastAPI" />
      <Box plan={plan} x={x[2]} y={y[0]} w={bw} h={bh} title="Policy memory" sub="MongoDB" />
      <Box plan={plan} x={x[1]} y={y[1]} w={bw} h={bh} title="Allowed" sub="tool runs" />
      <Box plan={plan} x={x[2]} y={y[1]} w={bw} h={bh} title="Jev" sub="risk score" />
      <Box plan={plan} x={x[2]} y={y[2]} w={bw} h={bh} title="Blocked" sub="never runs" tone="accent" />
      <Box plan={plan} x={x[2]} y={y[3]} w={bw} h={bh} title="Architect" sub="drafts a rule" tone="good" />
      <Box plan={plan} x={x[1]} y={y[3]} w={bw} h={bh} title="Compiler" sub="replays traffic" tone="good" />
      <Box plan={plan} x={x[0]} y={y[3]} w={bw} h={bh} title="New policy" sub="0 false alarms" tone="good" />
    </>
  )
}

/** Shows the wide drawing where there is room for it and the phone one where there is not. */
function Drawing({ label, plans, wide: Wide, phone: Phone }: {
  label: string
  plans: { wide: Plan; phone: Plan }
  wide: (p: { plan: Plan }) => React.ReactNode
  phone: (p: { plan: Plan }) => React.ReactNode
}) {
  return (
    <div className="dg" role="img" aria-label={label}>
      <svg className="dg-wide" viewBox={`0 0 ${plans.wide.w} ${plans.wide.h}`} aria-hidden>
        <Wide plan={plans.wide} />
      </svg>
      <svg className="dg-phone" viewBox={`0 0 ${plans.phone.w} ${plans.phone.h}`} aria-hidden>
        <Phone plan={plans.phone} />
      </svg>
    </div>
  )
}

/** Context management: a cheap gate decides which messages reach the rule extractor. */
export function ContextDrawing() {
  return (
    <Drawing
      label="How it works: each user message is scored by the Jev gate. Messages below the threshold skip the extractor, saving 27% of calls. The rest go to the extractor LLM, which writes standing rules into a registry that survives compaction and is put back into the compacted context."
      plans={CONTEXT}
      wide={ContextPlan}
      phone={ContextPlan}
    />
  )
}

/** Immune Harness: every tool call goes through the gateway, and what Jev blocks teaches new policies. */
export function ImmuneDrawing() {
  return (
    <Drawing
      label="How it works: an agent's tool call goes to the gateway, which checks policy memory. A hit is blocked from memory without an LLM call. A miss goes to Jev for a risk score: up to 0.8 is allowed, above 0.8 is blocked. The Architect then drafts a rule, the Compiler replays it against normal traffic, and the new policy is reloaded into every gateway."
      plans={IMMUNE}
      wide={ImmuneWide}
      phone={ImmunePhone}
    />
  )
}

/* ---------- Football ---------- */

// Copied from the saved notebook of 15 October 2025, a week before the match.
const CALLS = [
  { model: 'XGBoost', odds: [62.5, 19.7, 17.8] },
  { model: 'XGBoost, class-weighted', odds: [35.4, 30.1, 34.5] },
  { model: 'SVM', odds: [29.2, 30.4, 40.3] },
]
const OUTCOMES = ['Athletic', 'Draw', 'Qarabağ']

/** What the three models said before the match, under how it ended. */
export function MatchDrawing() {
  return (
    <figure className="match">
      <p className="match-score">
        <span>Athletic Club</span>
        <strong>3–1</strong>
        <span>Qarabağ</span>
      </p>
      <p className="match-when">What my models said a week before</p>
      <ul className="match-calls">
        {CALLS.map((c) => (
          <li key={c.model}>
            <span className="match-model">{c.model}</span>
            <span className="match-bar">
              {c.odds.map((o, i) => (
                <span key={OUTCOMES[i]} data-outcome={i} style={{ flexGrow: o }}>
                  <span className="sr-only">{OUTCOMES[i]} </span>
                  {o.toFixed(1)}%
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p className="match-key" aria-hidden>
        {OUTCOMES.map((o, i) => (
          <span key={o} data-outcome={i}>
            {o}
          </span>
        ))}
      </p>
    </figure>
  )
}
