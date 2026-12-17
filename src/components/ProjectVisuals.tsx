import type { ReactElement } from 'react'

const ACID = '#c9f158'
const VIOLET = '#b0a2ff'
const ORANGE = '#ff9a62'
const BLUE = '#6fc8ff'
const BONE = '#ecebe4'

function DotPattern({ id }: { id: string }) {
  return (
    <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1" fill="rgba(236,235,228,0.09)" />
    </pattern>
  )
}

function ArrowMarker({ id, fill }: { id: string; fill: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="7"
      refY="5"
      markerWidth="7"
      markerHeight="7"
      orient="auto-start-reverse"
    >
      <path d="M 0 1 L 9 5 L 0 9 z" fill={fill} />
    </marker>
  )
}

/* ==========================================================================
   01 — nanoGPT: decoder block stack
   ========================================================================== */
export function NanoGptVisual() {
  return (
    <svg
      viewBox="0 0 520 420"
      className="pv__svg"
      role="img"
      aria-label="nanoGPT decoder block diagram: embeddings, multi-head causal attention, feed-forward, add and norm, logits"
    >
      <defs>
        <DotPattern id="pv-dots-nano" />
        <linearGradient id="pv-nano-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ACID} stopOpacity="0.16" />
          <stop offset="1" stopColor={ACID} stopOpacity="0" />
        </linearGradient>
        <ArrowMarker id="pv-arrow-nano" fill="rgba(236,235,228,0.42)" />
      </defs>

      <rect width="520" height="420" fill="url(#pv-dots-nano)" />
      <rect x="92" y="70" width="376" height="266" fill="url(#pv-nano-glow)" />

      <text x="26" y="33" className="pv-mono" fill="rgba(236,235,228,0.58)">
        Fig. 01 — Decoder block
      </text>
      <text x="494" y="33" textAnchor="end" className="pv-mono" fill="rgba(236,235,228,0.42)">
        ×6 layers
      </text>

      {/* logits */}
      <text x="280" y="88" textAnchor="middle" className="pv-mono" fill={ACID}>
        Logits → 65 vocab
      </text>

      {/* connectors */}
      {[
        [96, 113],
        [143, 160],
        [209, 226],
        [257, 274],
        [325, 342],
      ].map(([y1, y2]) => (
        <line
          key={y1}
          x1="280"
          x2="280"
          y1={y1}
          y2={y2}
          stroke="rgba(236,235,228,0.34)"
          strokeWidth="1.2"
          markerEnd="url(#pv-arrow-nano)"
        />
      ))}

      {/* residual arcs */}
      <path
        d="M420 361 C 472 352, 474 260, 424 244"
        fill="none"
        stroke="rgba(236,235,228,0.26)"
        strokeDasharray="4 5"
        strokeWidth="1.1"
      />
      <path
        d="M424 242 C 472 228, 474 144, 424 130"
        fill="none"
        stroke="rgba(236,235,228,0.26)"
        strokeDasharray="4 5"
        strokeWidth="1.1"
      />
      <circle cx="424" cy="242" r="2.6" fill="rgba(236,235,228,0.5)" />

      {/* blocks */}
      <g>
        <rect
          x="140"
          y="113"
          width="280"
          height="29"
          rx="8"
          fill="rgba(236,235,228,0.045)"
          stroke="rgba(236,235,228,0.18)"
        />
        <text
          x="280"
          y="128"
          textAnchor="middle"
          dominantBaseline="middle"
          className="pv-mono pv-label"
          fill="rgba(236,235,228,0.72)"
        >
          Add &amp; Norm
        </text>

        <rect
          x="140"
          y="160"
          width="280"
          height="47"
          rx="10"
          fill="rgba(176,162,255,0.1)"
          stroke="rgba(176,162,255,0.6)"
        />
        <text
          x="280"
          y="184"
          textAnchor="middle"
          dominantBaseline="middle"
          className="pv-mono pv-label"
          fill="#dcd6ff"
        >
          Feed-forward · GELU
        </text>

        <rect
          x="140"
          y="226"
          width="280"
          height="29"
          rx="8"
          fill="rgba(236,235,228,0.045)"
          stroke="rgba(236,235,228,0.18)"
        />
        <text
          x="280"
          y="241"
          textAnchor="middle"
          dominantBaseline="middle"
          className="pv-mono pv-label"
          fill="rgba(236,235,228,0.72)"
        >
          Add &amp; Norm
        </text>

        <rect
          x="140"
          y="274"
          width="280"
          height="49"
          rx="10"
          fill="rgba(201,241,88,0.1)"
          stroke="rgba(201,241,88,0.66)"
        />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            className="pv-head"
            x={156 + i * 7}
            y={292 - (i % 3) * 3}
            width="4"
            height={13 + (i % 3) * 3}
            rx="2"
            fill={ACID}
            opacity={0.45 + (i % 3) * 0.2}
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
        <text
          x="300"
          y="299"
          textAnchor="middle"
          dominantBaseline="middle"
          className="pv-mono pv-label"
          fill={ACID}
        >
          Multi-head causal attention
        </text>

        <rect
          x="140"
          y="342"
          width="280"
          height="36"
          rx="9"
          fill="rgba(236,235,228,0.03)"
          stroke="rgba(236,235,228,0.24)"
          strokeDasharray="4 5"
        />
        <text
          x="280"
          y="360"
          textAnchor="middle"
          dominantBaseline="middle"
          className="pv-mono pv-label"
          fill="rgba(236,235,228,0.66)"
        >
          Token + position embedding
        </text>
      </g>

      {/* causal mask mini-matrix */}
      <g transform="translate(46 168)">
        <text x="-20" y="-13" className="pv-mono pv-small" fill="rgba(236,235,228,0.46)">
          Causal mask
        </text>
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 5 }).map((__, c) => (
            <rect
              key={`${r}-${c}`}
              x={c * 13}
              y={r * 13}
              width="10"
              height="10"
              rx="2"
              fill={c <= r ? ACID : 'rgba(236,235,228,0.08)'}
              opacity={c <= r ? 0.28 + (r === c ? 0.62 : 0.16 * (r - c)) : 1}
            />
          )),
        )}
      </g>

      {/* travelling activations */}
      <circle cx="280" cy="352" r="3.2" fill={ACID} className="pv-flow" />
      <circle cx="280" cy="352" r="3.2" fill={VIOLET} className="pv-flow pv-flow--delay" />

      <text x="26" y="401" className="pv-mono" fill="rgba(236,235,228,0.62)">
        <tspan fill={ACID}>→ </tspan>
        &ldquo;ROMEO: What light through yonder window breaks?&rdquo;
      </text>
      <text x="494" y="401" textAnchor="end" className="pv-mono" fill={ACID}>
        loss 1.4697
      </text>
    </svg>
  )
}

/* ==========================================================================
   02 — Orchestra: multi-agent graph
   ========================================================================== */
export function OrchestraVisual() {
  return (
    <svg
      viewBox="0 0 520 420"
      className="pv__svg"
      role="img"
      aria-label="Orchestra multi-agent graph: planner delegating to researcher, coder and critic agents with shared memory and a refine loop"
    >
      <defs>
        <DotPattern id="pv-dots-orch" />
        <ArrowMarker id="pv-arrow-orch" fill="rgba(176,162,255,0.8)" />
      </defs>

      <rect width="520" height="420" fill="url(#pv-dots-orch)" />

      <text x="26" y="33" className="pv-mono" fill="rgba(236,235,228,0.58)">
        Fig. 02 — Agent mesh
      </text>
      <text x="494" y="33" textAnchor="end" className="pv-mono" fill="rgba(236,235,228,0.42)">
        4 roles · 1 goal
      </text>

      {/* edges: planner → agents */}
      <path
        id="pv-edge-res"
        d="M232 102 C 200 142, 120 140, 92 185"
        fill="none"
        stroke="rgba(176,162,255,0.5)"
        strokeWidth="1.3"
        markerEnd="url(#pv-arrow-orch)"
      />
      <path
        d="M260 102 L260 185"
        fill="none"
        stroke="rgba(176,162,255,0.5)"
        strokeWidth="1.3"
        markerEnd="url(#pv-arrow-orch)"
      />
      <path
        id="pv-edge-cri"
        d="M288 102 C 320 142, 400 140, 428 185"
        fill="none"
        stroke="rgba(176,162,255,0.5)"
        strokeWidth="1.3"
        markerEnd="url(#pv-arrow-orch)"
      />

      {/* critic → planner feedback loop */}
      <path
        id="pv-edge-loop"
        d="M484 208 C 512 170, 508 74, 339 80"
        fill="none"
        stroke={VIOLET}
        strokeWidth="1.2"
        strokeDasharray="5 6"
        markerEnd="url(#pv-arrow-orch)"
        className="pv-dash"
      />
      <text x="500" y="152" textAnchor="end" className="pv-mono pv-small" fill={VIOLET}>
        refine
      </text>

      {/* agents → memory */}
      <path
        id="pv-edge-mem1"
        d="M92 232 C 92 272, 118 308, 146 318"
        fill="none"
        stroke="rgba(236,235,228,0.24)"
        strokeWidth="1.1"
      />
      <path
        id="pv-edge-mem2"
        d="M260 232 L260 300"
        fill="none"
        stroke="rgba(236,235,228,0.24)"
        strokeWidth="1.1"
      />
      <path
        id="pv-edge-mem3"
        d="M428 232 C 428 272, 402 308, 374 318"
        fill="none"
        stroke="rgba(236,235,228,0.24)"
        strokeWidth="1.1"
      />

      {/* planner */}
      <rect
        x="185"
        y="58"
        width="150"
        height="44"
        rx="22"
        fill="rgba(176,162,255,0.16)"
        stroke={VIOLET}
        strokeWidth="1.3"
      />
      <circle cx="207" cy="80" r="4" fill={VIOLET} />
      <text
        x="270"
        y="80"
        textAnchor="middle"
        dominantBaseline="middle"
        className="pv-mono pv-label"
        fill="#e4defc"
      >
        Planner
      </text>

      {/* agents */}
      {[
        { x: 36, cx: 92, label: 'Researcher', sub: 'tools: web · pdf' },
        { x: 204, cx: 260, label: 'Coder', sub: 'tools: python · git' },
        { x: 372, cx: 428, label: 'Critic', sub: 'checks: tests · facts' },
      ].map((agent) => (
        <g key={agent.label}>
          <rect
            x={agent.x}
            y="188"
            width="112"
            height="42"
            rx="12"
            fill="rgba(236,235,228,0.045)"
            stroke="rgba(236,235,228,0.26)"
          />
          <circle cx={agent.x + 16} cy="209" r="3" fill={ACID} />
          <text
            x={agent.cx + 6}
            y="209"
            textAnchor="middle"
            dominantBaseline="middle"
            className="pv-mono pv-label"
            fill={BONE}
          >
            {agent.label}
          </text>
          <text
            x={agent.cx}
            y="252"
            textAnchor="middle"
            className="pv-mono pv-small"
            fill="rgba(236,235,228,0.4)"
          >
            {agent.sub}
          </text>
        </g>
      ))}

      {/* shared memory */}
      <rect
        x="146"
        y="300"
        width="228"
        height="42"
        rx="13"
        fill="rgba(201,241,88,0.09)"
        stroke="rgba(201,241,88,0.6)"
      />
      <text
        x="260"
        y="321"
        textAnchor="middle"
        dominantBaseline="middle"
        className="pv-mono pv-label"
        fill={ACID}
      >
        Shared memory
      </text>

      {/* animated packets (SMIL) */}
      <circle r="2.8" fill={ACID}>
        <animateMotion dur="1.9s" repeatCount="indefinite" path="M260 103 L260 184" />
      </circle>
      <circle r="2.6" fill={ACID}>
        <animateMotion dur="2.5s" repeatCount="indefinite" path="M232 102 C 200 142, 120 140, 92 185" />
      </circle>
      <circle r="2.6" fill={ACID}>
        <animateMotion dur="2.3s" begin="-0.8s" repeatCount="indefinite" path="M288 102 C 320 142, 400 140, 428 185" />
      </circle>
      <circle r="2.6" fill={VIOLET}>
        <animateMotion dur="3.4s" repeatCount="indefinite" path="M484 208 C 512 170, 508 74, 339 80" />
      </circle>
      <circle r="2.4" fill={VIOLET}>
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M92 232 C 92 272, 118 308, 146 318" />
      </circle>
      <circle r="2.4" fill={VIOLET}>
        <animateMotion dur="2.2s" begin="-1s" repeatCount="indefinite" path="M260 232 L260 298" />
      </circle>
      <circle r="2.4" fill={VIOLET}>
        <animateMotion dur="2.8s" begin="-0.4s" repeatCount="indefinite" path="M428 232 C 428 272, 402 308, 374 318" />
      </circle>

      {/* run log */}
      <text x="26" y="380" className="pv-mono pv-small" fill="rgba(236,235,228,0.6)">
        <tspan fill={ACID}>$ </tspan>
        orchestra run &ldquo;Build a RAG eval harness&rdquo;
      </text>
      <text x="26" y="399" className="pv-mono pv-small" fill="rgba(236,235,228,0.46)">
        <tspan fill={VIOLET}>› </tspan>
        plan → research → code → critique
        <tspan fill={ACID}> → ✓ done</tspan>
      </text>
    </svg>
  )
}

/* ==========================================================================
   03 — ByteForge: BPE merge tree
   ========================================================================== */
export function ByteForgeVisual() {
  const byteChips = [
    { x: 97, label: 'l' },
    { x: 153, label: 'o' },
    { x: 209, label: 'w' },
    { x: 265, label: 'e' },
    { x: 321, label: 'r' },
    { x: 377, label: 's' },
  ]
  const merges = [
    { x: 137, label: 'lo' },
    { x: 225, label: 'we' },
    { x: 313, label: 'rs' },
  ]
  const tokens = [
    { x: 159, label: 'low' },
    { x: 269, label: 'ers' },
  ]

  return (
    <svg
      viewBox="0 0 520 420"
      className="pv__svg"
      role="img"
      aria-label="Byte-pair encoding: characters l o w e r s merged into lo we rs and then into tokens low ers"
    >
      <defs>
        <DotPattern id="pv-dots-byte" />
        <ArrowMarker id="pv-arrow-byte" fill="rgba(255,154,98,0.8)" />
      </defs>

      <rect width="520" height="420" fill="url(#pv-dots-byte)" />

      <text x="26" y="33" className="pv-mono" fill="rgba(236,235,228,0.58)">
        Fig. 03 — BPE merges
      </text>
      <text x="494" y="33" textAnchor="end" className="pv-mono" fill="rgba(236,235,228,0.42)">
        vocab 512
      </text>

      <text x="280" y="86" textAnchor="middle" className="pv-mono pv-small" fill="rgba(236,235,228,0.46)">
        Greedy merge by pair frequency
      </text>
      <line x1="280" y1="96" x2="280" y2="130" stroke="rgba(236,235,228,0.3)" markerEnd="url(#pv-arrow-byte)" />

      {/* tier labels */}
      <text x="26" y="162" className="pv-mono pv-small" fill="rgba(236,235,228,0.42)">
        Tokens
      </text>
      <text x="26" y="254" className="pv-mono pv-small" fill="rgba(236,235,228,0.42)">
        Merges
      </text>
      <text x="26" y="346" className="pv-mono pv-small" fill="rgba(236,235,228,0.42)">
        Bytes
      </text>

      {/* merge connectors: tier 2 → tier 1 */}
      {[
        'M172 226 C 172 206, 198 204, 204 182',
        'M260 226 C 260 208, 222 204, 208 182',
        'M348 226 C 348 206, 322 204, 316 182',
      ].map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="rgba(255,154,98,0.55)"
          strokeWidth="1.2"
          strokeDasharray="4 5"
          className="pv-dash"
        />
      ))}

      {/* merge connectors: tier 1 → tier 2 */}
      {[
        'M120 318 C 120 296, 158 298, 169 276',
        'M176 318 C 176 296, 172 292, 172 276',
        'M232 318 C 232 296, 250 296, 257 276',
        'M288 318 C 288 298, 266 296, 263 276',
        'M344 318 C 344 296, 346 292, 348 276',
        'M400 318 C 400 296, 362 298, 351 276',
      ].map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="rgba(236,235,228,0.22)"
          strokeWidth="1.1"
          strokeDasharray="3 5"
          className="pv-dash"
        />
      ))}

      {/* top tier tokens */}
      {tokens.map((token) => (
        <g key={token.label}>
          <rect
            x={token.x}
            y="136"
            width="92"
            height="44"
            rx="11"
            fill="rgba(255,154,98,0.2)"
            stroke={ORANGE}
            strokeWidth="1.3"
          />
          <text
            x={token.x + 46}
            y="158"
            textAnchor="middle"
            dominantBaseline="middle"
            className="pv-chip pv-chip--bright"
          >
            {token.label}
          </text>
        </g>
      ))}

      {/* middle tier merges */}
      {merges.map((merge) => (
        <g key={merge.label}>
          <rect
            x={merge.x}
            y="228"
            width="70"
            height="44"
            rx="10"
            fill="rgba(255,154,98,0.11)"
            stroke="rgba(255,154,98,0.55)"
          />
          <text
            x={merge.x + 35}
            y="250"
            textAnchor="middle"
            dominantBaseline="middle"
            className="pv-chip"
            fill="#ffcfb2"
          >
            {merge.label}
          </text>
        </g>
      ))}

      {/* bottom tier bytes */}
      {byteChips.map((chip) => (
        <g key={chip.label}>
          <rect
            x={chip.x}
            y="320"
            width="46"
            height="44"
            rx="10"
            fill="rgba(236,235,228,0.055)"
            stroke="rgba(236,235,228,0.22)"
          />
          <text
            x={chip.x + 23}
            y="342"
            textAnchor="middle"
            dominantBaseline="middle"
            className="pv-chip"
            fill="rgba(236,235,228,0.82)"
          >
            {chip.label}
          </text>
        </g>
      ))}

      <text x="26" y="384" className="pv-mono pv-small" fill="rgba(236,235,228,0.55)">
        <tspan fill={ORANGE}>merge #128 </tspan>
        (&apos;l&apos;, &apos;o&apos;) → &apos;lo&apos; · 4,812 occurrences
      </text>
      <text x="26" y="402" className="pv-mono pv-small" fill="rgba(236,235,228,0.74)">
        <tspan fill={ACID}>→ </tspan>
        encode(&ldquo;lowers&rdquo;) = [&ldquo;low&rdquo;, &ldquo;ers&rdquo;] · 2 tokens
      </text>
    </svg>
  )
}

/* ==========================================================================
   04 — Atlas: retrieval flow
   ========================================================================== */
export function AtlasVisual() {
  const chunks: { r: number; c: number; hot: number }[] = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const hot = [0, 5, 6, 10, 15].includes(r * 4 + c) ? 1 : 0
      chunks.push({ r, c, hot })
    }
  }

  return (
    <svg
      viewBox="0 0 520 420"
      className="pv__svg"
      role="img"
      aria-label="Atlas retrieval flow: documents split into chunks, embedded into a vector index, re-ranked and answered with citations"
    >
      <defs>
        <DotPattern id="pv-dots-atlas" />
        <ArrowMarker id="pv-arrow-atlas" fill="rgba(236,235,228,0.5)" />
        <ArrowMarker id="pv-arrow-atlas-acid" fill={ACID} />
      </defs>

      <rect width="520" height="420" fill="url(#pv-dots-atlas)" />

      <text x="26" y="33" className="pv-mono" fill="rgba(236,235,228,0.58)">
        Fig. 04 — Retrieval flow
      </text>
      <text x="494" y="33" textAnchor="end" className="pv-mono" fill="rgba(236,235,228,0.42)">
        cited answers
      </text>

      {/* panel 1 — documents */}
      <rect x="26" y="56" width="140" height="140" rx="14" fill="rgba(236,235,228,0.035)" stroke="rgba(236,235,228,0.16)" />
      <text x="40" y="78" className="pv-mono pv-small" fill="rgba(236,235,228,0.5)">
        Documents
      </text>
      {['paper_01.pdf', 'paper_02.pdf', 'notes.md'].map((name, i) => (
        <g key={name}>
          <rect
            x="40"
            y={94 + i * 32}
            width="112"
            height="26"
            rx="6"
            fill="rgba(236,235,228,0.055)"
            stroke="rgba(236,235,228,0.18)"
          />
          <rect x="48" y={104 + i * 32} width="5" height="7" rx="1.5" fill={i === 2 ? ACID : BLUE} />
          <text
            x="60"
            y={107 + i * 32}
            dominantBaseline="middle"
            className="pv-mono pv-tiny"
            fill="rgba(236,235,228,0.74)"
          >
            {name}
          </text>
        </g>
      ))}

      {/* arrow 1 */}
      <line x1="170" y1="126" x2="186" y2="126" stroke="rgba(236,235,228,0.45)" strokeWidth="1.3" markerEnd="url(#pv-arrow-atlas)" />

      {/* panel 2 — chunks */}
      <rect x="190" y="56" width="140" height="140" rx="14" fill="rgba(236,235,228,0.035)" stroke="rgba(236,235,228,0.16)" />
      <text x="204" y="78" className="pv-mono pv-small" fill="rgba(236,235,228,0.5)">
        Chunks
      </text>
      {chunks.map(({ r, c, hot }) => (
        <rect
          key={`${r}-${c}`}
          x={204 + c * 25}
          y={92 + r * 25}
          width="20"
          height="20"
          rx="5"
          fill={hot ? 'rgba(201,241,88,0.7)' : 'rgba(236,235,228,0.08)'}
          stroke={hot ? ACID : 'rgba(236,235,228,0.14)'}
        />
      ))}

      {/* arrow 2 */}
      <line x1="334" y1="126" x2="350" y2="126" stroke="rgba(236,235,228,0.45)" strokeWidth="1.3" markerEnd="url(#pv-arrow-atlas)" />

      {/* panel 3 — vector index */}
      <rect x="354" y="56" width="140" height="140" rx="14" fill="rgba(236,235,228,0.035)" stroke="rgba(236,235,228,0.16)" />
      <text x="368" y="78" className="pv-mono pv-small" fill="rgba(236,235,228,0.5)">
        Vector index
      </text>
      {[
        [382, 104],
        [398, 126],
        [384, 152],
        [402, 172],
        [452, 100],
        [472, 120],
        [462, 172],
        [486, 150],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.4" fill="rgba(236,235,228,0.3)" />
      ))}
      <circle cx="424" cy="140" r="3.2" fill={VIOLET} />
      <circle cx="446" cy="164" r="3.2" fill={VIOLET} />
      <circle cx="476" cy="102" r="3.2" fill={VIOLET} />
      <line x1="424" y1="140" x2="446" y2="164" stroke="rgba(176,162,255,0.4)" strokeWidth="1" />
      <line x1="446" y1="164" x2="476" y2="102" stroke="rgba(176,162,255,0.25)" strokeWidth="1" />
      <circle cx="432" cy="122" r="4.4" fill={ACID} />
      <circle cx="432" cy="122" r="9" fill="none" stroke={ACID} strokeOpacity="0.4" />
      <circle cx="460" cy="144" r="4.4" fill={ACID} />
      <circle cx="460" cy="144" r="9" fill="none" stroke={ACID} strokeOpacity="0.4" />
      <text x="482" y="188" textAnchor="end" className="pv-mono pv-tiny" fill="rgba(236,235,228,0.42)">
        top-k = 5
      </text>

      {/* flow: index → re-rank */}
      <path
        d="M424 196 C 424 210, 396 212, 382 224"
        fill="none"
        stroke="rgba(201,241,88,0.6)"
        strokeWidth="1.3"
        strokeDasharray="4 5"
        markerEnd="url(#pv-arrow-atlas-acid)"
        className="pv-dash"
      />

      {/* query pill */}
      <rect x="26" y="222" width="230" height="38" rx="19" fill="rgba(111,200,255,0.1)" stroke="rgba(111,200,255,0.6)" />
      <circle cx="46" cy="241" r="3.4" fill={BLUE} />
      <text x="58" y="242" dominantBaseline="middle" className="pv-mono" style={{ fontSize: 9.2, letterSpacing: '0.06em' }} fill="#d5ecff">
        How does attention scale?
      </text>

      <line x1="260" y1="241" x2="284" y2="241" stroke={ACID} strokeWidth="1.3" markerEnd="url(#pv-arrow-atlas-acid)" />

      {/* re-rank pill */}
      <rect x="290" y="222" width="118" height="38" rx="12" fill="rgba(176,162,255,0.12)" stroke="rgba(176,162,255,0.65)" />
      <text
        x="349"
        y="242"
        textAnchor="middle"
        dominantBaseline="middle"
        className="pv-mono pv-label"
        fill="#e2dcff"
      >
        Re-rank
      </text>

      <line x1="349" y1="262" x2="349" y2="280" stroke="rgba(201,241,88,0.75)" strokeWidth="1.3" markerEnd="url(#pv-arrow-atlas-acid)" />

      {/* answer card */}
      <rect x="26" y="286" width="468" height="104" rx="14" fill="rgba(201,241,88,0.055)" stroke="rgba(201,241,88,0.4)" />
      <rect x="26" y="298" width="4" height="80" rx="2" fill={ACID} />
      <text x="46" y="310" className="pv-mono pv-small" fill={ACID}>
        Answer
      </text>
      <text x="46" y="337" className="pv-sans" fill="rgba(236,235,228,0.88)">
        Attention scores are divided by √dₖ so gradients stay stable
      </text>
      <text x="46" y="359" className="pv-sans" fill="rgba(236,235,228,0.88)">
        and softmax doesn&apos;t saturate.
      </text>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${262 + i * 28} 343)`}>
          <rect width="22" height="19" rx="5" fill={ACID} />
          <text x="11" y="10" textAnchor="middle" dominantBaseline="middle" className="pv-mono pv-tiny" fill="#0b0b0d">
            {i + 1}
          </text>
        </g>
      ))}
      <text x="46" y="380" className="pv-mono pv-tiny" fill="rgba(236,235,228,0.42)">
        sources: vaswani et al. 2017 · paper_02.pdf
      </text>
    </svg>
  )
}

export const PROJECT_VISUALS: Record<string, () => ReactElement> = {
  nanogpt: NanoGptVisual,
  orchestra: OrchestraVisual,
  byteforge: ByteForgeVisual,
  atlas: AtlasVisual,
}
