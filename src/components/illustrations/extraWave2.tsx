import type { ReactNode } from 'react';

function Frame({
  bg = '#f8fafc',
  border = '#cbd5e1',
  children,
}: {
  bg?: string;
  border?: string;
  children: ReactNode;
}) {
  return (
    <>
      <rect x="0" y="0" width="400" height="260" rx="14" fill={bg} />
      {children}
      <rect
        x="2"
        y="2"
        width="396"
        height="256"
        rx="12"
        fill="none"
        stroke={border}
        strokeWidth="2"
      />
    </>
  );
}

function CuteBee({
  x,
  y,
  scale = 1,
  flip = false,
  pollen = false,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  pollen?: boolean;
}) {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      {/* Wings */}
      <ellipse cx="-6" cy="-16" rx="13" ry="8" transform="rotate(-22 -6 -16)" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.5" opacity="0.9" />
      <ellipse cx="6" cy="-15" rx="11" ry="7" transform="rotate(18 6 -15)" fill="#f0f9ff" stroke="#7dd3fc" strokeWidth="1.5" opacity="0.85" />
      {/* Stinger */}
      <polygon points="-24,2 -32,4 -24,6" fill="#1e293b" />
      {/* Body */}
      <ellipse cx="0" cy="3" rx="24" ry="15" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
      {/* Stripes */}
      <path d="M -9 -11 Q -6 3 -9 17" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
      <path d="M 1 -12 Q 4 3 1 18" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
      {/* Face */}
      <circle cx="15" cy="-1" r="2.6" fill="#1e293b" />
      <circle cx="16" cy="-2" r="0.9" fill="#ffffff" />
      <path d="M 14 6 Q 18 9 21 5" fill="none" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
      {/* Antennae */}
      <path d="M 16 -10 Q 20 -20 25 -19" fill="none" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="25" cy="-19" r="2.2" fill="#1e293b" />
      <path d="M 11 -11 Q 13 -22 18 -22" fill="none" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="18" cy="-22" r="2.2" fill="#1e293b" />
      {/* Legs / pollen */}
      <path d="M -6 17 L -8 24 M 2 17 L 2 24" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
      {pollen && (
        <>
          <circle cx="-8" cy="22" r="4" fill="#fde047" stroke="#eab308" strokeWidth="1" />
          <circle cx="2" cy="22" r="4" fill="#fde047" stroke="#eab308" strokeWidth="1" />
        </>
      )}
    </g>
  );
}

function PaperBoat({
  x,
  y,
  fill = '#ef4444',
  shade = '#dc2626',
  scale = 1,
  tilt = 0,
}: {
  x: number;
  y: number;
  fill?: string;
  shade?: string;
  scale?: number;
  tilt?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt}) scale(${scale})`}>
      <polygon points="-38,0 38,0 26,16 -26,16" fill={fill} stroke="#1e293b" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="0,-32 -18,0 18,0" fill="#ffffff" stroke="#1e293b" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="0,-32 0,0 18,0" fill={shade} opacity="0.22" />
      <line x1="0" y1="-32" x2="0" y2="16" stroke="#1e293b" strokeWidth="1.2" opacity="0.45" />
    </g>
  );
}

export const EXTRA_SCENES_WAVE2: Record<string, () => ReactNode> = {
  // =========================================================================
  // BOOK 1: BUSY LITTLE BEE (Phase 1)
  // =========================================================================
  'w2-bee-cover': () => (
    <Frame bg="#fefce8" border="#fde047">
      <rect x="0" y="0" width="400" height="175" rx="14" fill="#bae6fd" />
      <circle cx="335" cy="52" r="30" fill="#fde047" stroke="#facc15" strokeWidth="4" />
      <path d="M 0 175 Q 100 148 210 168 Q 315 186 400 160 L 400 260 L 0 260 Z" fill="#86efac" />
      {/* Flowers */}
      <g transform="translate(82, 185)">
        <line x1="0" y1="0" x2="0" y2="48" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="-12" cy="-4" r="10" fill="#f43f5e" />
        <circle cx="12" cy="-4" r="10" fill="#f43f5e" />
        <circle cx="0" cy="-14" r="10" fill="#f43f5e" />
        <circle cx="0" cy="8" r="10" fill="#f43f5e" />
        <circle cx="0" cy="-2" r="7" fill="#fde047" />
      </g>
      <g transform="translate(310, 195)">
        <line x1="0" y1="0" x2="0" y2="42" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="-11" cy="-3" r="9" fill="#a855f7" />
        <circle cx="11" cy="-3" r="9" fill="#a855f7" />
        <circle cx="0" cy="-13" r="9" fill="#a855f7" />
        <circle cx="0" cy="7" r="9" fill="#a855f7" />
        <circle cx="0" cy="-2" r="6" fill="#fde047" />
      </g>
      {/* Flight trail */}
      <path d="M 105 142 Q 145 92 185 108" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="5 6" />
      <CuteBee x={205} y={102} scale={1.55} />
    </Frame>
  ),

  'w2-bee-1': () => (
    <Frame bg="#fffbeb" border="#fde68a">
      <rect x="0" y="0" width="400" height="200" rx="14" fill="#fef3c7" />
      <circle cx="78" cy="64" r="36" fill="#facc15" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line
          key={a}
          x1={78 + Math.cos((a * Math.PI) / 180) * 44}
          y1={64 + Math.sin((a * Math.PI) / 180) * 44}
          x2={78 + Math.cos((a * Math.PI) / 180) * 56}
          y2={64 + Math.sin((a * Math.PI) / 180) * 56}
          stroke="#f59e0b"
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      <path d="M 0 190 Q 120 165 240 185 Q 330 198 400 175 L 400 260 L 0 260 Z" fill="#86efac" />
      {/* Cozy hive */}
      <g transform="translate(290, 130)">
        <ellipse cx="0" cy="0" rx="46" ry="52" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
        <path d="M -42 -12 Q 0 -4 42 -12 M -46 8 Q 0 16 46 8 M -38 28 Q 0 34 38 28" fill="none" stroke="#b45309" strokeWidth="2.5" />
        <path d="M -12 46 Q -12 24 0 24 Q 12 24 12 46 Z" fill="#451a03" />
      </g>
      <CuteBee x={225} y={142} scale={1.2} flip />
    </Frame>
  ),

  'w2-bee-2': () => (
    <Frame bg="#e0f2fe" border="#7dd3fc">
      <rect x="0" y="0" width="400" height="260" rx="14" fill="#bae6fd" />
      {/* Fluffy clouds */}
      <g fill="#ffffff">
        <circle cx="75" cy="70" r="22" />
        <circle cx="98" cy="64" r="26" />
        <circle cx="122" cy="72" r="20" />
        <circle cx="290" cy="84" r="20" />
        <circle cx="314" cy="78" r="24" />
        <circle cx="336" cy="86" r="18" />
      </g>
      <path d="M 65 205 Q 145 170 195 125" fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="6 6" />
      <CuteBee x={212} y={115} scale={1.6} />
      <path d="M 0 220 Q 200 198 400 225 L 400 260 L 0 260 Z" fill="#4ade80" />
    </Frame>
  ),

  'w2-bee-3': () => (
    <Frame bg="#fef2f2" border="#fca5a5">
      <rect x="0" y="0" width="400" height="205" rx="14" fill="#e0f2fe" />
      <path d="M 0 195 L 400 195 L 400 260 L 0 260 Z" fill="#86efac" />
      {/* Giant red tulip */}
      <line x1="205" y1="138" x2="205" y2="235" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" />
      <path d="M 205 198 Q 165 178 158 148 Q 190 162 205 188 Z" fill="#22c55e" />
      <path d="M 162 96 Q 160 152 205 152 Q 250 152 248 96 Q 226 118 205 84 Q 184 118 162 96 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="2.5" />
      <CuteBee x={175} y={76} scale={1.3} />
    </Frame>
  ),

  'w2-bee-4': () => (
    <Frame bg="#faf5ff" border="#d8b4fe">
      <rect x="0" y="0" width="400" height="205" rx="14" fill="#e0f2fe" />
      <path d="M 0 195 L 400 195 L 400 260 L 0 260 Z" fill="#86efac" />
      {/* Purple daisy */}
      <line x1="210" y1="132" x2="210" y2="238" stroke="#16a34a" strokeWidth="7" strokeLinecap="round" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse
          key={a}
          cx={210 + Math.cos((a * Math.PI) / 180) * 32}
          cy={125 + Math.sin((a * Math.PI) / 180) * 32}
          rx="18"
          ry="11"
          transform={`rotate(${a} ${210 + Math.cos((a * Math.PI) / 180) * 32} ${125 + Math.sin((a * Math.PI) / 180) * 32})`}
          fill="#c084fc"
          stroke="#9333ea"
          strokeWidth="1.5"
        />
      ))}
      <circle cx="210" cy="125" r="22" fill="#facc15" stroke="#eab308" strokeWidth="2" />
      <CuteBee x={205} y={88} scale={1.25} pollen />
    </Frame>
  ),

  'w2-bee-5': () => (
    <Frame bg="#fff7ed" border="#fdba74">
      <rect x="0" y="0" width="400" height="190" rx="14" fill="#fed7aa" />
      <circle cx="70" cy="150" r="34" fill="#fb923c" opacity="0.85" />
      <path d="M 0 185 Q 150 165 400 185 L 400 260 L 0 260 Z" fill="#4ade80" />
      {/* Tree branch and hive */}
      <path d="M 240 48 Q 315 58 400 38" fill="none" stroke="#78350f" strokeWidth="14" strokeLinecap="round" />
      <g transform="translate(305, 112)">
        <ellipse cx="0" cy="0" rx="44" ry="50" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
        <path d="M -40 -10 Q 0 -2 40 -10 M -44 10 Q 0 18 44 10 M -36 28 Q 0 35 36 28" fill="none" stroke="#b45309" strokeWidth="2.5" />
        <path d="M -12 45 Q -12 24 0 24 Q 12 24 12 45 Z" fill="#451a03" />
      </g>
      <path d="M 95 104 Q 170 76 240 120" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="5 6" />
      <CuteBee x={175} y={96} scale={1.35} pollen />
    </Frame>
  ),

  'w2-bee-6': () => (
    <Frame bg="#fefce8" border="#fde047">
      <rect x="0" y="0" width="400" height="260" rx="14" fill="#312e81" />
      {/* Twinkling stars and moon */}
      <circle cx="330" cy="54" r="24" fill="#fef08a" />
      <circle cx="340" cy="48" r="22" fill="#312e81" />
      <circle cx="65" cy="48" r="3" fill="#fef08a" />
      <circle cx="130" cy="36" r="2.5" fill="#fef08a" />
      <circle cx="245" cy="42" r="3" fill="#fef08a" />
      {/* Warm glowing hive interior */}
      <ellipse cx="200" cy="148" rx="115" ry="88" fill="#f59e0b" stroke="#b45309" strokeWidth="4" />
      <ellipse cx="200" cy="148" rx="95" ry="70" fill="#fef3c7" />
      <CuteBee x={200} y={145} scale={1.65} />
      {/* Zzz */}
      <text x="262" y="108" fontSize="18" fontWeight="800" fill="#b45309" fontFamily="system-ui, sans-serif">
        Zzz
      </text>
    </Frame>
  ),

  // =========================================================================
  // BOOK 2: THE PAPER BOAT RACE (Phase 2)
  // =========================================================================
  'w2-boat-cover': () => (
    <Frame bg="#f0f9ff" border="#7dd3fc">
      <rect x="0" y="0" width="400" height="145" rx="14" fill="#bae6fd" />
      <circle cx="335" cy="48" r="26" fill="#fde047" />
      {/* Grass and stream */}
      <rect x="0" y="130" width="400" height="130" fill="#86efac" />
      <path d="M 0 165 Q 130 142 260 172 Q 340 190 400 168 L 400 228 Q 300 245 180 222 Q 80 202 0 224 Z" fill="#38bdf8" />
      {/* Ripples */}
      <path d="M 45 188 Q 75 182 105 188 M 240 205 Q 275 198 310 205" fill="none" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
      <PaperBoat x={140} y={176} fill="#ef4444" shade="#b91c1c" scale={1.2} tilt={-4} />
      <PaperBoat x={265} y={190} fill="#2563eb" shade="#1d4ed8" scale={1.2} tilt={3} />
    </Frame>
  ),

  'w2-boat-1': () => (
    <Frame bg="#f0f9ff" border="#93c5fd">
      <rect x="0" y="0" width="400" height="175" rx="14" fill="#dbeafe" />
      {/* Rainbow */}
      <path d="M 45 175 A 120 120 0 0 1 285 175" fill="none" stroke="#f87171" strokeWidth="7" />
      <path d="M 52 175 A 113 113 0 0 1 278 175" fill="none" stroke="#facc15" strokeWidth="7" />
      <path d="M 59 175 A 106 106 0 0 1 271 175" fill="none" stroke="#4ade80" strokeWidth="7" />
      <path d="M 66 175 A 99 99 0 0 1 264 175" fill="none" stroke="#38bdf8" strokeWidth="7" />
      <rect x="0" y="175" width="400" height="85" fill="#86efac" />
      {/* Two sheets of colored paper on a picnic blanket */}
      <rect x="95" y="192" width="210" height="48" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      <rect x="122" y="200" width="64" height="32" rx="3" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
      <rect x="214" y="200" width="64" height="32" rx="3" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.5" />
    </Frame>
  ),

  'w2-boat-2': () => (
    <Frame bg="#fffbeb" border="#fcd34d">
      <rect x="35" y="45" width="330" height="175" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      {/* Step arrows */}
      <polygon points="95,95 145,95 120,62" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <path d="M 162 110 L 195 110" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <polygon points="195,104 207,110 195,116" fill="#64748b" />
      <PaperBoat x={275} y={102} fill="#ef4444" shade="#991b1b" scale={1.15} />
      <PaperBoat x={145} y={178} fill="#3b82f6" shade="#1d4ed8" scale={1.15} />
      <PaperBoat x={275} y={178} fill="#ef4444" shade="#991b1b" scale={1.15} />
    </Frame>
  ),

  'w2-boat-3': () => (
    <Frame bg="#f0f9ff" border="#7dd3fc">
      <rect x="0" y="0" width="400" height="105" fill="#d1fae5" />
      <rect x="0" y="105" width="400" height="30" fill="#cbd5e1" />
      <rect x="0" y="135" width="400" height="90" fill="#38bdf8" />
      <rect x="0" y="225" width="400" height="35" fill="#94a3b8" />
      {/* Starting twig */}
      <line x1="95" y1="130" x2="95" y2="230" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
      <PaperBoat x={145} y={168} fill="#ef4444" shade="#b91c1c" scale={1.15} />
      <PaperBoat x={150} y={204} fill="#3b82f6" shade="#1d4ed8" scale={1.15} />
    </Frame>
  ),

  'w2-boat-4': () => (
    <Frame bg="#e0f2fe" border="#38bdf8">
      <rect x="0" y="0" width="400" height="115" fill="#bbf7d0" />
      <rect x="0" y="115" width="400" height="145" fill="#0ea5e9" />
      {/* Wind swirls */}
      <path d="M 45 55 Q 115 40 165 55 Q 185 62 175 76 Q 165 86 152 76" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 190 42 Q 260 28 315 44" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      {/* Floating green leaves */}
      <ellipse cx="90" cy="195" rx="16" ry="7" transform="rotate(-15 90 195)" fill="#22c55e" />
      <ellipse cx="325" cy="160" rx="16" ry="7" transform="rotate(12 325 160)" fill="#16a34a" />
      {/* Boats speeding */}
      <PaperBoat x={180} y={162} fill="#ef4444" shade="#b91c1c" scale={1.2} tilt={5} />
      <PaperBoat x={255} y={202} fill="#3b82f6" shade="#1d4ed8" scale={1.2} tilt={6} />
    </Frame>
  ),

  'w2-boat-5': () => (
    <Frame bg="#e0f2fe" border="#38bdf8">
      <rect x="0" y="0" width="400" height="90" fill="#bbf7d0" />
      <rect x="0" y="90" width="400" height="170" fill="#38bdf8" />
      {/* Smooth pebble */}
      <ellipse cx="220" cy="192" rx="28" ry="18" fill="#94a3b8" stroke="#475569" strokeWidth="2.5" />
      {/* Spin arrows around blue boat */}
      <path d="M 150 185 A 38 24 0 1 1 205 210" fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="5 5" />
      <PaperBoat x={172} y={192} fill="#3b82f6" shade="#1d4ed8" scale={1.15} tilt={-18} />
      <PaperBoat x={295} y={145} fill="#ef4444" shade="#b91c1c" scale={1.15} tilt={3} />
    </Frame>
  ),

  'w2-boat-6': () => (
    <Frame bg="#f0fdf4" border="#4ade80">
      <rect x="0" y="0" width="400" height="95" fill="#bbf7d0" />
      <rect x="0" y="95" width="400" height="165" fill="#38bdf8" />
      {/* Finish twig */}
      <line x1="295" y1="88" x2="295" y2="250" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
      <polygon points="295,62 332,74 295,86" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
      <PaperBoat x={275} y={155} fill="#ef4444" shade="#b91c1c" scale={1.2} />
      <PaperBoat x={275} y={208} fill="#3b82f6" shade="#1d4ed8" scale={1.2} />
      {/* Cheer stars */}
      <circle cx="85" cy="48" r="6" fill="#facc15" />
      <circle cx="135" cy="36" r="5" fill="#f43f5e" />
      <circle cx="205" cy="46" r="6" fill="#facc15" />
    </Frame>
  ),

  // =========================================================================
  // BOOK 3: INSIDE A HONEYBEE HIVE (Phase 3)
  // =========================================================================
  'w2-hive-cover': () => (
    <Frame bg="#fffbeb" border="#f59e0b">
      {/* Honeycomb background */}
      {[0, 1, 2, 3, 4].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => {
          const cx = 42 + col * 62 + (row % 2) * 31;
          const cy = 38 + row * 48;
          return (
            <polygon
              key={`${row}-${col}`}
              points={`${cx},${cy - 22} ${cx + 20},${cy - 11} ${cx + 20},${cy + 11} ${cx},${cy + 22} ${cx - 20},${cy + 11} ${cx - 20},${cy - 11}`}
              fill={(row + col) % 3 === 0 ? '#fde047' : '#fef08a'}
              stroke="#d97706"
              strokeWidth="2.5"
            />
          );
        }),
      )}
      <CuteBee x={140} y={125} scale={1.25} />
      <CuteBee x={265} y={165} scale={1.15} flip />
    </Frame>
  ),

  'w2-hive-1': () => (
    <Frame bg="#ecfdf5" border="#6ee7b7">
      <rect x="0" y="0" width="400" height="190" fill="#bae6fd" />
      <rect x="0" y="190" width="400" height="70" fill="#4ade80" />
      {/* Hollow tree trunk */}
      <path d="M 110 20 L 290 20 L 310 230 L 90 230 Z" fill="#92400e" stroke="#451a03" strokeWidth="3" />
      <ellipse cx="200" cy="135" rx="68" ry="82" fill="#451a03" />
      {/* Hive inside hollow */}
      <ellipse cx="200" cy="130" rx="52" ry="64" fill="#f59e0b" />
      <path d="M 155 110 Q 200 120 245 110 M 150 135 Q 200 145 250 135 M 158 160 Q 200 170 242 160" fill="none" stroke="#b45309" strokeWidth="3" />
      <CuteBee x={62} y={96} scale={0.9} />
      <CuteBee x={342} y={115} scale={0.9} flip />
    </Frame>
  ),

  'w2-hive-2': () => (
    <Frame bg="#fefce8" border="#facc15">
      {/* Three bee roles side by side */}
      <g>
        <rect x="24" y="34" width="108" height="192" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
        <CuteBee x={78} y={115} scale={1.35} />
        <polygon points="66,82 72,72 78,80 84,72 90,82" fill="#facc15" stroke="#b45309" strokeWidth="1.5" />
        <text x="78" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350f" fontFamily="system-ui, sans-serif">
          Queen
        </text>
      </g>
      <g>
        <rect x="146" y="34" width="108" height="192" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
        <CuteBee x={200} y={120} scale={1.1} pollen />
        <text x="200" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350f" fontFamily="system-ui, sans-serif">
          Worker
        </text>
      </g>
      <g>
        <rect x="268" y="34" width="108" height="192" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
        <CuteBee x={322} y={120} scale={1.2} flip />
        <text x="322" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350f" fontFamily="system-ui, sans-serif">
          Drone
        </text>
      </g>
    </Frame>
  ),

  'w2-hive-3': () => (
    <Frame bg="#fffbeb" border="#fbbf24">
      <CuteBee x={125} y={118} scale={1.5} />
      {/* Wax flakes */}
      <polygon points="180,155 198,148 206,162 188,168" fill="#fef08a" stroke="#d97706" strokeWidth="2" />
      <polygon points="212,175 232,168 238,184 218,190" fill="#fef08a" stroke="#d97706" strokeWidth="2" />
      {/* Fresh comb wall */}
      <g transform="translate(295, 130)">
        <polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15" fill="#fde047" stroke="#d97706" strokeWidth="3" />
        <polygon points="0,30 26,45 26,75 0,90 -26,75 -26,45" fill="#fef08a" stroke="#d97706" strokeWidth="3" />
      </g>
    </Frame>
  ),

  'w2-hive-4': () => (
    <Frame bg="#fefce8" border="#eab308">
      {/* Close-up hexagon grid with callout */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const cx = 92 + c * 66 + (r % 2) * 33;
          const cy = 72 + r * 56;
          const highlight = r === 1 && c === 1;
          return (
            <polygon
              key={`${r}-${c}`}
              points={`${cx},${cy - 28} ${cx + 25},${cy - 14} ${cx + 25},${cy + 14} ${cx},${cy + 28} ${cx - 25},${cy + 14} ${cx - 25},${cy - 14}`}
              fill={highlight ? '#f59e0b' : '#fde047'}
              stroke={highlight ? '#78350f' : '#d97706'}
              strokeWidth={highlight ? 4 : 2.5}
            />
          );
        }),
      )}
      <text x="200" y="238" textAnchor="middle" fontSize="14" fontWeight="700" fill="#78350f" fontFamily="system-ui, sans-serif">
        6 equal sides — zero wasted space!
      </text>
    </Frame>
  ),

  'w2-hive-5': () => (
    <Frame bg="#fff7ed" border="#fb923c">
      {[100, 200, 300].map((cx, i) => (
        <g key={cx}>
          <polygon
            points={`${cx},88 ${cx + 42},112 ${cx + 42},160 ${cx},184 ${cx - 42},160 ${cx - 42},112`}
            fill="#fef3c7"
            stroke="#d97706"
            strokeWidth="3"
          />
          {/* Cute curled larva */}
          <path
            d={`M ${cx - 14} 140 Q ${cx} 118 ${cx + 16} 138 Q ${cx + 8} 156 ${cx - 8} 148`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={12 + i * 2}
            strokeLinecap="round"
          />
          <circle cx={cx - 14} cy={140} r="3" fill="#94a3b8" />
        </g>
      ))}
      <CuteBee x={200} y={54} scale={1.0} />
    </Frame>
  ),

  'w2-hive-6': () => (
    <Frame bg="#fefce8" border="#facc15">
      <circle cx="65" cy="55" r="24" fill="#fde047" stroke="#f59e0b" strokeWidth="3" />
      {/* Figure-eight waggle dance */}
      <path
        d="M 190 140 C 130 80, 130 200, 190 140 C 250 80, 250 200, 190 140"
        fill="none"
        stroke="#ea580c"
        strokeWidth="4"
        strokeDasharray="6 6"
      />
      <CuteBee x={190} y={140} scale={1.2} />
      {/* Flower target */}
      <g transform="translate(335, 135)">
        <circle cx="-10" cy="0" r="10" fill="#ec4899" />
        <circle cx="10" cy="0" r="10" fill="#ec4899" />
        <circle cx="0" cy="-10" r="10" fill="#ec4899" />
        <circle cx="0" cy="10" r="10" fill="#ec4899" />
        <circle cx="0" cy="0" r="7" fill="#facc15" />
      </g>
      <path d="M 255 135 L 305 135" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <polygon points="305,129 317,135 305,141" fill="#16a34a" />
    </Frame>
  ),

  'w2-hive-7': () => (
    <Frame bg="#fffbeb" border="#f59e0b">
      {/* Cells with golden nectar */}
      {[120, 200, 280].map((cx) => (
        <polygon
          key={cx}
          points={`${cx},125 ${cx + 34},145 ${cx + 34},185 ${cx},205 ${cx - 34},185 ${cx - 34},145`}
          fill="#fbbf24"
          stroke="#b45309"
          strokeWidth="3"
        />
      ))}
      <CuteBee x={150} y={84} scale={1.15} />
      <CuteBee x={250} y={84} scale={1.15} flip />
      {/* Wind arcs from fanning wings */}
      <path d="M 145 104 Q 160 120 145 135 M 255 104 Q 240 120 255 135" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
    </Frame>
  ),

  'w2-hive-8': () => (
    <Frame bg="#fef3c7" border="#d97706">
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const cx = 92 + c * 66 + (r % 2) * 33;
          const cy = 68 + r * 56;
          return (
            <polygon
              key={`${r}-${c}`}
              points={`${cx},${cy - 26} ${cx + 24},${cy - 13} ${cx + 24},${cy + 13} ${cx},${cy + 26} ${cx - 24},${cy + 13} ${cx - 24},${cy - 13}`}
              fill="#fef08a"
              stroke="#b45309"
              strokeWidth="3"
            />
          );
        }),
      )}
      {/* Golden honey jar */}
      <g transform="translate(200, 158)">
        <rect x="-34" y="-22" width="68" height="62" rx="14" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
        <rect x="-26" y="-32" width="52" height="12" rx="4" fill="#fef3c7" stroke="#78350f" strokeWidth="2.5" />
        <text x="0" y="14" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff" fontFamily="system-ui, sans-serif">
          HONEY
        </text>
      </g>
    </Frame>
  ),

  // =========================================================================
  // BOOK 4: MAPS, COMPASSES, AND VOYAGERS (Phase 4)
  // =========================================================================
  'w2-maps-cover': () => (
    <Frame bg="#eff6ff" border="#60a5fa">
      <rect x="28" y="24" width="344" height="212" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
      {/* Latitude/longitude lines */}
      <line x1="28" y1="95" x2="372" y2="95" stroke="#d97706" strokeWidth="1.2" opacity="0.45" />
      <line x1="28" y1="165" x2="372" y2="165" stroke="#d97706" strokeWidth="1.2" opacity="0.45" />
      <line x1="142" y1="24" x2="142" y2="236" stroke="#d97706" strokeWidth="1.2" opacity="0.45" />
      <line x1="258" y1="24" x2="258" y2="236" stroke="#d97706" strokeWidth="1.2" opacity="0.45" />
      {/* Dotted voyage route */}
      <path d="M 75 182 Q 165 110 250 142 Q 305 162 330 85" fill="none" stroke="#dc2626" strokeWidth="3" strokeDasharray="6 6" />
      {/* Compass rose */}
      <g transform="translate(132, 130)">
        <circle cx="0" cy="0" r="44" fill="#ffffff" stroke="#1e3a8a" strokeWidth="3" />
        <polygon points="0,-38 8,-8 0,-12 -8,-8" fill="#dc2626" />
        <polygon points="0,38 8,8 0,12 -8,8" fill="#1e3a8a" />
        <polygon points="38,0 8,8 12,0 8,-8" fill="#2563eb" />
        <polygon points="-38,0 -8,8 -12,0 -8,-8" fill="#2563eb" />
        <circle cx="0" cy="0" r="5" fill="#f59e0b" />
      </g>
      {/* Tiny ship */}
      <g transform="translate(295, 118)">
        <polygon points="-24,10 24,10 16,22 -16,22" fill="#78350f" />
        <polygon points="-2,-20 -2,8 18,4" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
      </g>
    </Frame>
  ),

  'w2-maps-1': () => (
    <Frame bg="#0f172a" border="#334155">
      <rect x="0" y="0" width="400" height="190" fill="#0f172a" />
      <rect x="0" y="190" width="400" height="70" fill="#1e3a8a" />
      {/* Stars & Big Dipper */}
      {[[60, 45], [115, 75], [155, 58], [210, 40], [290, 95], [340, 50]].map(([x, y], idx) => (
        <circle key={idx} cx={x} cy={y} r="2.5" fill="#e2e8f0" />
      ))}
      {/* North Star */}
      <polygon points="200,26 205,40 220,40 208,49 213,63 200,54 187,63 192,49 180,40 195,40" fill="#fde047" />
      <text x="200" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fde047" fontFamily="system-ui, sans-serif">
        North Star (Polaris)
      </text>
      {/* Horizon ship */}
      <polygon points="165,180 235,180 222,195 178,195" fill="#78350f" />
      <polygon points="200,136 200,178 225,172" fill="#f8fafc" />
    </Frame>
  ),

  'w2-maps-2': () => (
    <Frame bg="#e0f2fe" border="#38bdf8">
      <rect x="0" y="0" width="400" height="260" fill="#0284c7" />
      {/* Ocean swells */}
      <path d="M 0 185 Q 100 165 200 185 Q 300 205 400 185" fill="none" stroke="#7dd3fc" strokeWidth="3" />
      <path d="M 0 220 Q 100 200 200 220 Q 300 240 400 220" fill="none" stroke="#7dd3fc" strokeWidth="3" />
      {/* Polynesian stick chart */}
      <g transform="translate(200, 122)">
        <line x1="-110" y1="-55" x2="110" y2="55" stroke="#fde68a" strokeWidth="4" />
        <line x1="-110" y1="55" x2="110" y2="-55" stroke="#fde68a" strokeWidth="4" />
        <path d="M -90 0 Q 0 -60 90 0 Q 0 60 -90 0" fill="none" stroke="#fef3c7" strokeWidth="4" />
        <circle cx="0" cy="0" r="8" fill="#ffffff" stroke="#92400e" strokeWidth="2" />
        <circle cx="-65" cy="-32" r="7" fill="#ffffff" stroke="#92400e" strokeWidth="2" />
        <circle cx="65" cy="32" r="7" fill="#ffffff" stroke="#92400e" strokeWidth="2" />
      </g>
    </Frame>
  ),

  'w2-maps-3': () => (
    <Frame bg="#fefce8" border="#eab308">
      {/* Bowl of water */}
      <ellipse cx="200" cy="175" rx="115" ry="44" fill="#cbd5e1" stroke="#475569" strokeWidth="3" />
      <ellipse cx="200" cy="145" rx="108" ry="38" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
      {/* Floating magnetized needle */}
      <ellipse cx="200" cy="145" rx="22" ry="12" fill="#d97706" />
      <polygon points="200,115 206,145 194,145" fill="#dc2626" />
      <polygon points="200,175 206,145 194,145" fill="#1e293b" />
      <text x="200" y="70" textAnchor="middle" fontSize="15" fontWeight="800" fill="#dc2626" fontFamily="system-ui, sans-serif">
        N
      </text>
    </Frame>
  ),

  'w2-maps-4': () => (
    <Frame bg="#e2e8f0" border="#64748b">
      <rect x="0" y="0" width="400" height="175" fill="#94a3b8" />
      <rect x="0" y="175" width="400" height="85" fill="#1d4ed8" />
      {/* Stormy clouds */}
      <circle cx="110" cy="60" r="34" fill="#64748b" />
      <circle cx="150" cy="52" r="40" fill="#475569" />
      <circle cx="195" cy="62" r="32" fill="#64748b" />
      {/* Ship + brass compass inset */}
      <polygon points="75,165 155,165 140,185 90,185" fill="#78350f" />
      <polygon points="115,105 115,162 148,155" fill="#f8fafc" />
      <g transform="translate(300, 128)">
        <circle cx="0" cy="0" r="46" fill="#fef3c7" stroke="#b45309" strokeWidth="5" />
        <polygon points="0,-32 7,0 -7,0" fill="#dc2626" />
        <polygon points="0,32 7,0 -7,0" fill="#1e293b" />
      </g>
    </Frame>
  ),

  'w2-maps-5': () => (
    <Frame bg="#1e293b" border="#475569">
      <circle cx="320" cy="58" r="18" fill="#fde047" />
      {/* Brass astrolabe */}
      <g transform="translate(180, 140)">
        <circle cx="0" cy="-84" r="10" fill="none" stroke="#fbbf24" strokeWidth="4" />
        <circle cx="0" cy="0" r="74" fill="none" stroke="#fbbf24" strokeWidth="8" />
        <circle cx="0" cy="0" r="56" fill="none" stroke="#f59e0b" strokeWidth="2" />
        <line x1="-74" y1="0" x2="74" y2="0" stroke="#f59e0b" strokeWidth="2" />
        <line x1="0" y1="-74" x2="0" y2="74" stroke="#f59e0b" strokeWidth="2" />
        {/* Sighting bar */}
        <line x1="-58" y1="36" x2="58" y2="-36" stroke="#fde047" strokeWidth="6" strokeLinecap="round" />
        <circle cx="0" cy="0" r="6" fill="#b45309" />
      </g>
      <line x1="238" y1="104" x2="305" y2="66" stroke="#fde047" strokeWidth="2" strokeDasharray="5 5" />
    </Frame>
  ),

  'w2-maps-6': () => (
    <Frame bg="#fef3c7" border="#d97706">
      <rect x="44" y="34" width="312" height="192" rx="8" fill="#fffbeb" stroke="#b45309" strokeWidth="3" />
      {/* Drawn coastline */}
      <path d="M 75 75 Q 115 65 135 105 Q 110 145 145 180 L 75 180 Z" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
      <path d="M 245 70 Q 290 95 275 145 Q 315 165 320 195 L 245 195 Z" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
      {/* Quill pen */}
      <path d="M 215 150 Q 260 95 305 68 Q 285 112 228 158 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <line x1="215" y1="150" x2="202" y2="165" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
    </Frame>
  ),

  'w2-maps-7': () => (
    <Frame bg="#f8fafc" border="#94a3b8">
      {/* Globe on left */}
      <g transform="translate(115, 130)">
        <circle cx="0" cy="0" r="64" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
        <ellipse cx="0" cy="0" rx="30" ry="64" fill="none" stroke="#bae6fd" strokeWidth="2" />
        <line x1="-64" y1="0" x2="64" y2="0" stroke="#bae6fd" strokeWidth="2" />
        <path d="M -32 -28 Q -5 -12 -18 22 Q -42 15 -32 -28 Z" fill="#4ade80" />
        <path d="M 18 -34 Q 44 -10 34 26 Q 12 18 18 -34 Z" fill="#4ade80" />
      </g>
      <path d="M 195 130 L 230 130" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <polygon points="230,124 242,130 230,136" fill="#475569" />
      {/* Flat map on right */}
      <rect x="255" y="72" width="115" height="116" rx="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      <path d="M 272 102 Q 296 95 292 135 Q 272 142 272 102 Z" fill="#4ade80" />
      <path d="M 322 98 Q 352 110 345 148 Q 320 142 322 98 Z" fill="#4ade80" />
    </Frame>
  ),

  'w2-maps-8': () => (
    <Frame bg="#0f172a" border="#38bdf8">
      <circle cx="200" cy="165" r="78" fill="#0284c7" />
      <path d="M 160 125 Q 205 135 190 185 Q 150 180 160 125 Z" fill="#22c55e" />
      <path d="M 225 130 Q 255 150 245 190 Q 215 180 225 130 Z" fill="#22c55e" />
      {/* Orbiting satellite */}
      <g transform="translate(200, 48)">
        <rect x="-14" y="-8" width="28" height="16" rx="3" fill="#e2e8f0" />
        <rect x="-46" y="-6" width="28" height="12" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.5" />
        <rect x="18" y="-6" width="28" height="12" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.5" />
      </g>
      <path d="M 185 82 Q 200 94 215 82 M 175 96 Q 200 114 225 96" fill="none" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
    </Frame>
  ),

  // =========================================================================
  // BOOK 5: PATTERNS IN NATURE: THE FIBONACCI SECRET (Phase 5)
  // =========================================================================
  'w2-fib-cover': () => (
    <Frame bg="#faf5ff" border="#a855f7">
      {/* Golden spiral rectangle grid */}
      <g transform="translate(68, 42)">
        <rect x="0" y="0" width="264" height="176" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="2.5" />
        <line x1="164" y1="0" x2="164" y2="176" stroke="#7c3aed" strokeWidth="2" />
        <line x1="164" y1="108" x2="264" y2="108" stroke="#7c3aed" strokeWidth="2" />
        <line x1="202" y1="108" x2="202" y2="176" stroke="#7c3aed" strokeWidth="2" />
        {/* Smooth spiral arc */}
        <path
          d="M 0 176 A 164 164 0 0 1 164 12 A 100 100 0 0 1 264 108 A 62 62 0 0 1 202 170 A 38 38 0 0 1 164 132"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <circle cx="232" cy="150" r="5" fill="#7c3aed" />
    </Frame>
  ),

  'w2-fib-1': () => (
    <Frame bg="#f0fdf4" border="#4ade80">
      {/* Pinecone, daisy, and nautilus-like shell */}
      <g transform="translate(92, 130)">
        <ellipse cx="0" cy="0" rx="44" ry="56" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
        <path d="M -32 -22 L 32 22 M -32 22 L 32 -22 M -20 -42 L 36 -4 M -36 4 L 20 42" stroke="#d97706" strokeWidth="2.5" />
      </g>
      <g transform="translate(205, 130)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <ellipse
            key={a}
            cx={Math.cos((a * Math.PI) / 180) * 32}
            cy={Math.sin((a * Math.PI) / 180) * 32}
            rx="16"
            ry="9"
            transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 32} ${Math.sin((a * Math.PI) / 180) * 32})`}
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
        ))}
        <circle cx="0" cy="0" r="18" fill="#facc15" />
      </g>
      <g transform="translate(314, 130)">
        <circle cx="0" cy="0" r="46" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
        <path d="M 0 0 m 0 -6 a 6 6 0 1 1 -6 6 a 12 12 0 1 1 12 12 a 20 20 0 1 1 -20 -20 a 30 30 0 1 1 30 30" fill="none" stroke="#b45309" strokeWidth="2.5" />
      </g>
    </Frame>
  ),

  'w2-fib-2': () => (
    <Frame bg="#f5f3ff" border="#8b5cf6">
      {[
        { n: '1', x: 52 },
        { n: '1', x: 102 },
        { n: '2', x: 152 },
        { n: '3', x: 202 },
        { n: '5', x: 252 },
        { n: '8', x: 302 },
        { n: '13', x: 352 },
      ].map((item) => (
        <g key={item.x}>
          <rect x={item.x - 20} y="82" width="40" height="44" rx="8" fill="#7c3aed" />
          <text x={item.x} y="110" textAnchor="middle" fontSize="18" fontWeight="800" fill="#ffffff" fontFamily="system-ui, sans-serif">
            {item.n}
          </text>
        </g>
      ))}
      <path d="M 102 132 Q 127 165 152 132 M 152 132 Q 177 165 202 132 M 202 132 Q 227 165 252 132" fill="none" stroke="#f59e0b" strokeWidth="3" />
      <text x="200" y="205" textAnchor="middle" fontSize="14" fontWeight="700" fill="#4c1d95" fontFamily="system-ui, sans-serif">
        1 + 1 = 2   |   1 + 2 = 3   |   2 + 3 = 5   |   3 + 5 = 8
      </text>
    </Frame>
  ),

  'w2-fib-3': () => (
    <Frame bg="#fefce8" border="#eab308">
      {/* 3-petal lily */}
      <g transform="translate(85, 125)">
        {[0, 120, 240].map((a) => (
          <ellipse key={a} cx={Math.cos((a * Math.PI) / 180) * 26} cy={Math.sin((a * Math.PI) / 180) * 26} rx="20" ry="12" transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 26} ${Math.sin((a * Math.PI) / 180) * 26})`} fill="#f472b6" />
        ))}
        <circle cx="0" cy="0" r="10" fill="#fde047" />
        <text x="0" y="74" textAnchor="middle" fontSize="14" fontWeight="700" fill="#78350f" fontFamily="system-ui, sans-serif">
          3 petals
        </text>
      </g>
      {/* 5-petal buttercup */}
      <g transform="translate(200, 125)">
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 26} cy={Math.sin((a * Math.PI) / 180) * 26} r="15" fill="#facc15" stroke="#eab308" strokeWidth="1.5" />
        ))}
        <circle cx="0" cy="0" r="11" fill="#ca8a04" />
        <text x="0" y="74" textAnchor="middle" fontSize="14" fontWeight="700" fill="#78350f" fontFamily="system-ui, sans-serif">
          5 petals
        </text>
      </g>
      {/* 8-petal delphinium */}
      <g transform="translate(315, 125)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <ellipse key={a} cx={Math.cos((a * Math.PI) / 180) * 28} cy={Math.sin((a * Math.PI) / 180) * 28} rx="15" ry="9" transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 28} ${Math.sin((a * Math.PI) / 180) * 28})`} fill="#60a5fa" />
        ))}
        <circle cx="0" cy="0" r="12" fill="#fde047" />
        <text x="0" y="74" textAnchor="middle" fontSize="14" fontWeight="700" fill="#78350f" fontFamily="system-ui, sans-serif">
          8 petals
        </text>
      </g>
    </Frame>
  ),

  'w2-fib-4': () => (
    <Frame bg="#fffbeb" border="#f59e0b">
      <g transform="translate(200, 130)">
        {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((a) => (
          <ellipse
            key={a}
            cx={Math.cos((a * Math.PI) / 180) * 86}
            cy={Math.sin((a * Math.PI) / 180) * 86}
            rx="22"
            ry="10"
            transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 86} ${Math.sin((a * Math.PI) / 180) * 86})`}
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="1.5"
          />
        ))}
        <circle cx="0" cy="0" r="66" fill="#78350f" />
        {/* Phyllotaxis seed dots */}
        {Array.from({ length: 42 }, (_, i) => {
          const angle = i * 2.39996;
          const r = 8.8 * Math.sqrt(i);
          return <circle key={i} cx={Math.cos(angle) * r} cy={Math.sin(angle) * r} r="3.2" fill="#fde047" />;
        })}
      </g>
    </Frame>
  ),

  'w2-fib-5': () => (
    <Frame bg="#f8fafc" border="#a78bfa">
      <g transform="translate(200, 130)">
        <circle cx="0" cy="0" r="88" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="2.5" />
        <line x1="0" y1="0" x2="88" y2="0" stroke="#7c3aed" strokeWidth="2.5" />
        <line x1="0" y1="0" x2="-65" y2="-59" stroke="#f59e0b" strokeWidth="3" />
        <path d="M 28 0 A 28 28 0 1 0 -21 -19" fill="none" stroke="#ec4899" strokeWidth="3" />
        <text x="0" y="60" textAnchor="middle" fontSize="14" fontWeight="800" fill="#6d28d9" fontFamily="system-ui, sans-serif">
          137.5° Golden Angle
        </text>
      </g>
    </Frame>
  ),

  'w2-fib-6': () => (
    <Frame bg="#ffffff" border="#8b5cf6">
      <g transform="translate(95, 48)">
        <rect x="0" y="0" width="130" height="130" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2.5" />
        <rect x="130" y="0" width="80" height="80" fill="#ddd6fe" stroke="#6d28d9" strokeWidth="2.5" />
        <rect x="160" y="80" width="50" height="50" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2.5" />
        <rect x="130" y="100" width="30" height="30" fill="#a78bfa" stroke="#6d28d9" strokeWidth="2.5" />
        <text x="65" y="72" textAnchor="middle" fontSize="20" fontWeight="800" fill="#4c1d95" fontFamily="system-ui, sans-serif">
          8
        </text>
        <text x="170" y="46" textAnchor="middle" fontSize="18" fontWeight="800" fill="#4c1d95" fontFamily="system-ui, sans-serif">
          5
        </text>
        <text x="185" y="110" textAnchor="middle" fontSize="15" fontWeight="800" fill="#4c1d95" fontFamily="system-ui, sans-serif">
          3
        </text>
        <text x="145" y="120" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff" fontFamily="system-ui, sans-serif">
          2
        </text>
        <path d="M 0 130 A 130 130 0 0 1 130 0 A 80 80 0 0 1 210 80 A 50 50 0 0 1 160 130 A 30 30 0 0 1 130 100" fill="none" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </Frame>
  ),

  'w2-fib-7': () => (
    <Frame bg="#f5f3ff" border="#7c3aed">
      {/* Bar chart converging on 1.618 */}
      <line x1="56" y1="195" x2="352" y2="195" stroke="#475569" strokeWidth="2.5" />
      <line x1="56" y1="88" x2="352" y2="88" stroke="#ec4899" strokeWidth="2.5" strokeDasharray="6 5" />
      <text x="354" y="80" textAnchor="end" fontSize="12" fontWeight="800" fill="#db2777" fontFamily="system-ui, sans-serif">
        φ ≈ 1.618
      </text>
      {[
        { label: '3/2', h: 92, x: 85 },
        { label: '5/3', h: 112, x: 145 },
        { label: '8/5', h: 104, x: 205 },
        { label: '13/8', h: 108, x: 265 },
        { label: '34/21', h: 107, x: 325 },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x - 18} y={195 - b.h} width="36" height={b.h} rx="5" fill="#8b5cf6" />
          <text x={b.x} y="216" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155" fontFamily="system-ui, sans-serif">
            {b.label}
          </text>
        </g>
      ))}
    </Frame>
  ),

  'w2-fib-8': () => (
    <Frame bg="#0f172a" border="#7c3aed">
      <circle cx="70" cy="48" r="2" fill="#e2e8f0" />
      <circle cx="330" cy="60" r="2.5" fill="#e2e8f0" />
      <circle cx="95" cy="210" r="2" fill="#e2e8f0" />
      <circle cx="310" cy="200" r="2.5" fill="#e2e8f0" />
      {/* Spiral galaxy */}
      <g transform="translate(200, 130)">
        <circle cx="0" cy="0" r="16" fill="#fde047" />
        <path d="M 0 0 Q 42 -28 84 6 Q 112 34 95 72" fill="none" stroke="#c084fc" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
        <path d="M 0 0 Q -42 28 -84 -6 Q -112 -34 -95 -72" fill="none" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
        <path d="M 0 0 Q 26 42 -6 76" fill="none" stroke="#f472b6" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
        <path d="M 0 0 Q -26 -42 6 -76" fill="none" stroke="#f472b6" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
      </g>
    </Frame>
  ),
};
