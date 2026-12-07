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

function PacketBox({
  x,
  y,
  label,
  fill = '#e0f2fe',
  stroke = '#0284c7',
}: {
  x: number;
  y: number;
  label: string;
  fill?: string;
  stroke?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width="54" height="32" rx="6" fill={fill} stroke={stroke} strokeWidth="2.2" />
      <line x1={x + 8} y1={y + 10} x2={x + 46} y2={y + 10} stroke={stroke} strokeWidth="1.5" />
      <text
        x={x + 27}
        y={y + 24}
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="#0f172a"
        fontFamily="system-ui, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

function ServerRack({ x, y, h = 110 }: { x: number; y: number; h?: number }) {
  const slots = [0, 1, 2, 3];
  return (
    <g>
      <rect x={x} y={y} width="66" height={h} rx="7" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
      {slots.map((idx) => {
        const sy = y + 10 + idx * 24;
        return (
          <g key={idx}>
            <rect x={x + 8} y={sy} width="50" height="16" rx="3" fill="#334155" />
            <circle cx={x + 16} cy={sy + 8} r="2.8" fill={idx % 2 === 0 ? '#38bdf8' : '#4ade80'} />
            <line x1={x + 24} y1={sy + 8} x2={x + 50} y2={sy + 8} stroke="#94a3b8" strokeWidth="2" />
          </g>
        );
      })}
    </g>
  );
}

function StarField({ count = 18 }: { count?: number }) {
  const coords = [
    [34, 32],
    [76, 56],
    [118, 28],
    [164, 48],
    [212, 24],
    [258, 44],
    [304, 30],
    [352, 52],
    [54, 96],
    [98, 118],
    [144, 88],
    [238, 92],
    [286, 112],
    [342, 94],
    [372, 134],
    [28, 146],
    [188, 126],
    [318, 68],
  ];
  return (
    <g>
      {coords.slice(0, count).map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={idx % 3 === 0 ? 2.4 : 1.5}
          fill={idx % 4 === 0 ? '#fde047' : '#e2e8f0'}
        />
      ))}
    </g>
  );
}

function LighthouseTower({
  x = 200,
  y = 66,
  lit = true,
}: {
  x?: number;
  y?: number;
  lit?: boolean;
}) {
  return (
    <g>
      {lit && (
        <>
          <polygon points={`${x + 14},${y + 14} 396,${y - 18} 396,${y + 46}`} fill="#fef08a" opacity="0.72" />
          <polygon points={`${x - 14},${y + 14} 4,${y - 14} 4,${y + 42}`} fill="#fef08a" opacity="0.55" />
        </>
      )}
      <polygon
        points={`${x - 24},${y + 132} ${x - 14},${y + 28} ${x + 14},${y + 28} ${x + 24},${y + 132}`}
        fill="#f8fafc"
        stroke="#334155"
        strokeWidth="2.5"
      />
      <polygon
        points={`${x - 19},${y + 82} ${x - 16},${y + 58} ${x + 16},${y + 58} ${x + 19},${y + 82}`}
        fill="#dc2626"
      />
      <polygon
        points={`${x - 22},${y + 114} ${x - 20},${y + 96} ${x + 20},${y + 96} ${x + 22},${y + 114}`}
        fill="#dc2626"
      />
      <rect x={x - 18} y={y + 24} width="36" height="6" rx="2" fill="#334155" />
      <rect
        x={x - 12}
        y={y + 6}
        width="24"
        height="18"
        rx="2"
        fill={lit ? '#fde047' : '#475569'}
        stroke="#1e293b"
        strokeWidth="2.2"
      />
      <polygon points={`${x - 16},${y + 6} ${x},${y - 10} ${x + 16},${y + 6}`} fill="#1e293b" />
    </g>
  );
}

export const EXTRA_SCENES_P5: Record<string, () => ReactNode> = {
  // ── Book 1: How the Internet Connects the World ──────────────────────────
  'p5-internet-cover': () => (
    <Frame bg="#ecfeff" border="#7dd3fc">
      <circle cx="200" cy="132" r="78" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
      <ellipse cx="200" cy="132" rx="34" ry="78" fill="none" stroke="#0369a1" strokeWidth="2" />
      <line x1="122" y1="132" x2="278" y2="132" stroke="#0369a1" strokeWidth="2" />
      <path d="M134 94 Q200 108 266 94" fill="none" stroke="#0369a1" strokeWidth="2" />
      <path d="M134 170 Q200 156 266 170" fill="none" stroke="#0369a1" strokeWidth="2" />
      <line x1="68" y1="74" x2="145" y2="96" stroke="#0284c7" strokeWidth="3" strokeDasharray="5 4" />
      <line x1="332" y1="74" x2="255" y2="96" stroke="#0284c7" strokeWidth="3" strokeDasharray="5 4" />
      <line x1="72" y1="194" x2="146" y2="168" stroke="#0284c7" strokeWidth="3" strokeDasharray="5 4" />
      <line x1="328" y1="194" x2="254" y2="168" stroke="#0284c7" strokeWidth="3" strokeDasharray="5 4" />
      <circle cx="62" cy="70" r="14" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
      <circle cx="338" cy="70" r="14" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
      <circle cx="64" cy="196" r="14" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
      <circle cx="336" cy="196" r="14" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
      <circle cx="200" cy="132" r="8" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
    </Frame>
  ),
  'p5-internet-1': () => (
    <Frame bg="#f0f9ff" border="#bae6fd">
      <rect x="42" y="88" width="110" height="74" rx="8" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
      <rect x="50" y="96" width="94" height="52" rx="4" fill="#e0f2fe" />
      <rect x="30" y="162" width="134" height="12" rx="4" fill="#64748b" />
      <path d="M168 124 Q205 94 242 124 T312 124" fill="none" stroke="#0284c7" strokeWidth="3.5" strokeDasharray="6 4" />
      <circle cx="205" cy="109" r="6" fill="#f59e0b" />
      <circle cx="277" cy="139" r="6" fill="#f59e0b" />
      <rect x="316" y="72" width="46" height="110" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx="339" cy="96" r="6" fill="#38bdf8" />
      <circle cx="339" cy="120" r="6" fill="#4ade80" />
    </Frame>
  ),
  'p5-internet-2': () => (
    <Frame bg="#f8fafc" border="#cbd5e1">
      <rect x="34" y="98" width="124" height="44" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
      <text x="96" y="124" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a" fontFamily="monospace">
        learn.org
      </text>
      <path d="M164 120 L216 120" stroke="#0284c7" strokeWidth="3" />
      <polygon points="214,113 228,120 214,127" fill="#0284c7" />
      <rect x="172" y="54" width="56" height="34" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="200" y="75" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e" fontFamily="system-ui, sans-serif">
        DNS
      </text>
      <line x1="200" y1="88" x2="200" y2="118" stroke="#d97706" strokeWidth="2" strokeDasharray="3 3" />
      <rect x="234" y="98" width="132" height="44" rx="8" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.5" />
      <text x="300" y="124" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0c4a6e" fontFamily="monospace">
        198.51.100.4
      </text>
    </Frame>
  ),
  'p5-internet-3': () => (
    <Frame bg="#f1f5f9" border="#cbd5e1">
      <rect x="34" y="196" width="332" height="16" rx="4" fill="#cbd5e1" />
      <ServerRack x={68} y={84} />
      <ServerRack x={167} y={84} />
      <ServerRack x={266} y={84} />
      <path d="M98 62 Q200 32 302 62" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 4" />
      <circle cx="200" cy="48" r="8" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
    </Frame>
  ),
  'p5-internet-4': () => (
    <Frame bg="#f0f9ff" border="#bae6fd">
      <rect x="34" y="88" width="84" height="84" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
      <rect x="46" y="102" width="60" height="36" rx="4" fill="#bae6fd" />
      <line x1="46" y1="150" x2="106" y2="150" stroke="#64748b" strokeWidth="3" />
      <line x1="46" y1="160" x2="90" y2="160" stroke="#94a3b8" strokeWidth="3" />
      <path d="M126 130 L166 130" stroke="#0284c7" strokeWidth="3" />
      <polygon points="164,123 178,130 164,137" fill="#0284c7" />
      <PacketBox x={190} y={66} label="#1" />
      <PacketBox x={262} y={86} label="#2" fill="#dcfce7" stroke="#16a34a" />
      <PacketBox x={196} y={128} label="#3" fill="#fef3c7" stroke="#d97706" />
      <PacketBox x={268} y={154} label="#4" />
    </Frame>
  ),
  'p5-internet-5': () => (
    <Frame bg="#f8fafc" border="#cbd5e1">
      <circle cx="88" cy="130" r="24" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2.5" />
      <circle cx="220" cy="70" r="22" fill="#0ea5e9" stroke="#0c4a6e" strokeWidth="2.5" />
      <circle cx="220" cy="190" r="22" fill="#0ea5e9" stroke="#0c4a6e" strokeWidth="2.5" />
      <circle cx="330" cy="130" r="24" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
      <line x1="110" y1="118" x2="198" y2="78" stroke="#64748b" strokeWidth="3" />
      <line x1="110" y1="142" x2="198" y2="182" stroke="#0284c7" strokeWidth="3.5" />
      <line x1="242" y1="78" x2="308" y2="118" stroke="#64748b" strokeWidth="3" />
      <line x1="242" y1="182" x2="308" y2="142" stroke="#0284c7" strokeWidth="3.5" />
      <text x="88" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" fontFamily="system-ui, sans-serif">
        R1
      </text>
      <text x="220" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" fontFamily="system-ui, sans-serif">
        R2
      </text>
      <text x="220" y="194" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" fontFamily="system-ui, sans-serif">
        R3
      </text>
      <text x="330" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" fontFamily="system-ui, sans-serif">
        R4
      </text>
      <circle cx="154" cy="162" r="7" fill="#f59e0b" />
      <circle cx="275" cy="162" r="7" fill="#f59e0b" />
    </Frame>
  ),
  'p5-internet-6': () => (
    <Frame bg="#e0f2fe" border="#7dd3fc">
      <path d="M0 90 Q100 72 200 90 T400 90 L400 260 L0 260 Z" fill="#0369a1" opacity="0.22" />
      <path d="M0 198 Q120 184 240 200 T400 194 L400 260 L0 260 Z" fill="#cbd5e1" />
      <rect x="24" y="170" width="352" height="22" rx="11" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
      <line x1="36" y1="177" x2="364" y2="177" stroke="#38bdf8" strokeWidth="3" strokeDasharray="16 10" />
      <line x1="36" y1="185" x2="364" y2="185" stroke="#fde047" strokeWidth="3" strokeDasharray="12 14" />
      <circle cx="96" cy="126" r="8" fill="#ffffff" opacity="0.55" />
      <circle cx="264" cy="116" r="11" fill="#ffffff" opacity="0.45" />
      <circle cx="312" cy="138" r="6" fill="#ffffff" opacity="0.55" />
    </Frame>
  ),
  'p5-internet-7': () => (
    <Frame bg="#f0fdf4" border="#86efac">
      <PacketBox x={36} y={64} label="#3" fill="#fef3c7" stroke="#d97706" />
      <PacketBox x={36} y={114} label="#1" />
      <PacketBox x={36} y={164} label="#2" fill="#dcfce7" stroke="#16a34a" />
      <path d="M102 80 L166 122" stroke="#64748b" strokeWidth="2.5" />
      <path d="M102 130 L166 130" stroke="#64748b" strokeWidth="2.5" />
      <path d="M102 180 L166 138" stroke="#64748b" strokeWidth="2.5" />
      <rect x="176" y="72" width="186" height="116" rx="10" fill="#ffffff" stroke="#16a34a" strokeWidth="2.5" />
      <rect x="192" y="90" width="46" height="32" rx="5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
      <rect x="246" y="90" width="46" height="32" rx="5" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
      <rect x="300" y="90" width="46" height="32" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <line x1="192" y1="142" x2="346" y2="142" stroke="#334155" strokeWidth="3" />
      <line x1="192" y1="158" x2="310" y2="158" stroke="#94a3b8" strokeWidth="3" />
    </Frame>
  ),
  'p5-internet-8': () => (
    <Frame bg="#eff6ff" border="#93c5fd">
      <circle cx="200" cy="130" r="64" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" />
      <circle cx="200" cy="130" r="44" fill="none" stroke="#3b82f6" strokeWidth="1.8" strokeDasharray="4 4" />
      <rect x="64" y="42" width="42" height="30" rx="5" fill="#ffffff" stroke="#1e40af" strokeWidth="2" />
      <rect x="294" y="42" width="42" height="30" rx="5" fill="#ffffff" stroke="#1e40af" strokeWidth="2" />
      <rect x="64" y="188" width="42" height="30" rx="5" fill="#ffffff" stroke="#1e40af" strokeWidth="2" />
      <rect x="294" y="188" width="42" height="30" rx="5" fill="#ffffff" stroke="#1e40af" strokeWidth="2" />
      <line x1="106" y1="64" x2="154" y2="98" stroke="#2563eb" strokeWidth="2.5" />
      <line x1="294" y1="64" x2="246" y2="98" stroke="#2563eb" strokeWidth="2.5" />
      <line x1="106" y1="196" x2="154" y2="162" stroke="#2563eb" strokeWidth="2.5" />
      <line x1="294" y1="196" x2="246" y2="162" stroke="#2563eb" strokeWidth="2.5" />
      <circle cx="200" cy="130" r="14" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
    </Frame>
  ),

  // ── Book 2: Women of the Stars: Trailblazers in Astronomy ────────────────
  'p5-stars-cover': () => (
    <Frame bg="#1e1b4b" border="#6366f1">
      <StarField count={18} />
      <ellipse cx="200" cy="132" rx="112" ry="42" transform="rotate(-14 200 132)" fill="none" stroke="#818cf8" strokeWidth="2.5" />
      <ellipse cx="200" cy="132" rx="74" ry="26" transform="rotate(-14 200 132)" fill="none" stroke="#c7d2fe" strokeWidth="2" />
      <circle cx="200" cy="132" r="22" fill="#fde047" stroke="#f59e0b" strokeWidth="2.5" />
      <circle cx="110" cy="156" r="8" fill="#38bdf8" />
      <circle cx="288" cy="106" r="10" fill="#f472b6" />
      <path d="M52 214 L106 164 L126 184 Z" fill="#e2e8f0" />
    </Frame>
  ),
  'p5-stars-1': () => (
    <Frame bg="#0f172a" border="#475569">
      <StarField count={16} />
      <rect x="110" y="136" width="180" height="82" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
      <path d="M126 136 A74 74 0 0 1 274 136 Z" fill="#475569" stroke="#cbd5e1" strokeWidth="2.5" />
      <line x1="212" y1="88" x2="294" y2="42" stroke="#fde047" strokeWidth="10" strokeLinecap="round" />
      <line x1="212" y1="88" x2="294" y2="42" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
      <rect x="0" y="216" width="400" height="44" fill="#1e293b" />
    </Frame>
  ),
  'p5-stars-2': () => (
    <Frame bg="#1e1b4b" border="#6366f1">
      <StarField count={14} />
      <ellipse cx="288" cy="72" rx="44" ry="26" fill="#a855f7" opacity="0.45" />
      <ellipse cx="294" cy="74" rx="24" ry="14" fill="#f472b6" opacity="0.65" />
      <line x1="120" y1="198" x2="154" y2="128" stroke="#94a3b8" strokeWidth="4" />
      <line x1="186" y1="198" x2="154" y2="128" stroke="#94a3b8" strokeWidth="4" />
      <line x1="112" y1="146" x2="218" y2="92" stroke="#eab308" strokeWidth="14" strokeLinecap="round" />
      <circle cx="222" cy="90" r="8" fill="#bae6fd" stroke="#ca8a04" strokeWidth="2" />
      <rect x="0" y="198" width="400" height="62" fill="#312e81" />
    </Frame>
  ),
  'p5-stars-3': () => (
    <Frame bg="#0f172a" border="#4f46e5">
      <StarField count={16} />
      <polygon points="108,144 294,68 272,118" fill="#7dd3fc" opacity="0.38" />
      <polygon points="108,144 268,94 252,126" fill="#e0f2fe" opacity="0.6" />
      <circle cx="108" cy="144" r="14" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2.5" />
      <path d="M56 206 L124 190 L166 210 L214 184" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 4" />
    </Frame>
  ),
  'p5-stars-4': () => (
    <Frame bg="#1e293b" border="#64748b">
      <rect x="64" y="42" width="136" height="172" rx="6" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
      <circle cx="104" cy="92" r="6" fill="#fde047" />
      <circle cx="148" cy="126" r="10" fill="#fde047" />
      <circle cx="116" cy="166" r="4" fill="#e2e8f0" />
      <circle cx="164" cy="78" r="3" fill="#e2e8f0" />
      <rect x="224" y="64" width="128" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <polyline
        points="238,162 258,108 278,154 298,96 318,152 338,102"
        fill="none"
        stroke="#4338ca"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  ),
  'p5-stars-5': () => (
    <Frame bg="#1e1b4b" border="#818cf8">
      <StarField count={14} />
      <circle cx="88" cy="130" r="24" fill="#fde047" stroke="#f59e0b" strokeWidth="2.5" />
      <circle cx="294" cy="130" r="12" fill="#fde047" opacity="0.85" />
      <line x1="122" y1="130" x2="272" y2="130" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6 5" />
      <line x1="122" y1="118" x2="122" y2="142" stroke="#38bdf8" strokeWidth="2.5" />
      <line x1="272" y1="118" x2="272" y2="142" stroke="#38bdf8" strokeWidth="2.5" />
      <rect x="156" y="148" width="82" height="24" rx="5" fill="#312e81" stroke="#818cf8" strokeWidth="1.5" />
      <text x="197" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e0e7ff" fontFamily="system-ui, sans-serif">
        DISTANCE
      </text>
    </Frame>
  ),
  'p5-stars-6': () => (
    <Frame bg="#0f172a" border="#475569">
      <StarField count={12} />
      <circle cx="122" cy="156" r="46" fill="#2563eb" stroke="#60a5fa" strokeWidth="2.5" />
      <path d="M98 140 Q122 128 136 154 Q112 170 98 140 Z" fill="#4ade80" />
      <path d="M62 126 Q180 28 326 88" fill="none" stroke="#fde047" strokeWidth="3" strokeDasharray="6 5" />
      <polygon points="326,88 308,76 312,96" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
      <circle cx="332" cy="158" r="18" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
    </Frame>
  ),
  'p5-stars-7': () => (
    <Frame bg="#f8fafc" border="#cbd5e1">
      <rect x="44" y="42" width="166" height="176" rx="8" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
      <line x1="66" y1="74" x2="188" y2="74" stroke="#4338ca" strokeWidth="3" />
      <line x1="66" y1="98" x2="174" y2="98" stroke="#94a3b8" strokeWidth="3" />
      <line x1="66" y1="122" x2="182" y2="122" stroke="#94a3b8" strokeWidth="3" />
      <path d="M66 190 Q124 142 186 156" fill="none" stroke="#0284c7" strokeWidth="3" />
      <circle cx="294" cy="130" r="54" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
      <polyline
        points="268,132 288,150 322,108"
        fill="none"
        stroke="#15803d"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  ),
  'p5-stars-8': () => (
    <Frame bg="#0f172a" border="#6366f1">
      <StarField count={14} />
      <circle cx="200" cy="130" r="88" fill="#4338ca" opacity="0.28" stroke="#818cf8" strokeWidth="2" strokeDasharray="6 5" />
      <ellipse cx="200" cy="130" rx="58" ry="26" transform="rotate(-18 200 130)" fill="none" stroke="#e0e7ff" strokeWidth="3" />
      <ellipse cx="200" cy="130" rx="34" ry="15" transform="rotate(-18 200 130)" fill="none" stroke="#fde047" strokeWidth="2.5" />
      <circle cx="200" cy="130" r="10" fill="#fef08a" />
      <circle cx="144" cy="148" r="4" fill="#38bdf8" />
      <circle cx="256" cy="112" r="4" fill="#38bdf8" />
    </Frame>
  ),

  // ── Book 3: The Lighthouse at Storm's Edge ───────────────────────────────
  'p5-lighthouse-cover': () => (
    <Frame bg="#1e293b" border="#64748b">
      <path d="M0 198 Q70 184 140 198 T280 198 T400 198 L400 260 L0 260 Z" fill="#0284c7" />
      <polygon points="120,210 170,174 238,174 276,210" fill="#475569" />
      <LighthouseTower x={200} y={48} lit={true} />
    </Frame>
  ),
  'p5-lighthouse-1': () => (
    <Frame bg="#e2e8f0" border="#94a3b8">
      <circle cx="136" cy="130" r="64" fill="#ffffff" stroke="#334155" strokeWidth="4" />
      <circle cx="136" cy="130" r="52" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="136" y1="130" x2="104" y2="158" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
      <circle cx="136" cy="130" r="6" fill="#1e293b" />
      <path d="M238 118 Q248 92 276 96 Q292 76 320 88 Q348 90 348 116 Z" fill="#64748b" />
      <line x1="258" y1="134" x2="248" y2="156" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="290" y1="134" x2="280" y2="156" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="322" y1="134" x2="312" y2="156" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
    </Frame>
  ),
  'p5-lighthouse-2': () => (
    <Frame bg="#334155" border="#64748b">
      <path d="M0 194 Q80 176 160 194 T320 194 T400 194 L400 260 L0 260 Z" fill="#0369a1" />
      <polygon points="36,222 64,202 92,222" fill="#475569" />
      <polygon points="296,222 330,198 364,222" fill="#475569" />
      <LighthouseTower x={200} y={56} lit={false} />
    </Frame>
  ),
  'p5-lighthouse-3': () => (
    <Frame bg="#1e293b" border="#475569">
      <polygon points="0,236 160,162 290,114 400,236" fill="#475569" />
      <polygon points="122,144 268,94 282,126 128,154" fill="#fef08a" opacity="0.65" />
      <circle cx="96" cy="148" r="12" fill="#f59e0b" />
      <rect x="86" y="160" width="20" height="34" rx="5" fill="#0284c7" />
      <circle cx="132" cy="156" r="11" fill="#fbbf24" />
      <rect x="122" y="167" width="20" height="32" rx="5" fill="#16a34a" />
    </Frame>
  ),
  'p5-lighthouse-4': () => (
    <Frame bg="#f1f5f9" border="#94a3b8">
      <rect x="30" y="30" width="340" height="200" rx="8" fill="#e2e8f0" />
      <rect x="64" y="182" width="272" height="24" rx="4" fill="#94a3b8" />
      <ellipse cx="136" cy="168" rx="22" ry="10" fill="#78350f" opacity="0.7" />
      <path d="M220 154 L276 154 L286 144 L292 158 L276 164 L220 164 Z" fill="#475569" />
      <path d="M164 62 Q178 46 196 58" fill="none" stroke="#b45309" strokeWidth="3" />
      <path d="M204 62 Q218 46 236 58" fill="none" stroke="#b45309" strokeWidth="3" />
    </Frame>
  ),
  'p5-lighthouse-5': () => (
    <Frame bg="#fefce8" border="#fcd34d">
      <circle cx="200" cy="126" r="64" fill="#e0f2fe" stroke="#0284c7" strokeWidth="4" />
      <circle cx="200" cy="126" r="44" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
      <circle cx="200" cy="126" r="22" fill="#fde047" stroke="#d97706" strokeWidth="3" />
      <circle cx="96" cy="176" r="18" fill="none" stroke="#475569" strokeWidth="6" strokeDasharray="8 4" />
      <circle cx="304" cy="176" r="18" fill="none" stroke="#475569" strokeWidth="6" strokeDasharray="8 4" />
    </Frame>
  ),
  'p5-lighthouse-6': () => (
    <Frame bg="#0f172a" border="#475569">
      <rect x="44" y="102" width="46" height="58" rx="6" fill="#f59e0b" stroke="#fde047" strokeWidth="2.5" />
      <circle cx="67" cy="131" r="14" fill="#fef08a" />
      <circle cx="132" cy="131" r="8" fill="#fde047" />
      <circle cx="158" cy="131" r="8" fill="#fde047" />
      <circle cx="184" cy="131" r="8" fill="#fde047" />
      <rect x="212" y="124" width="26" height="14" rx="4" fill="#fde047" />
      <rect x="248" y="124" width="26" height="14" rx="4" fill="#fde047" />
      <rect x="284" y="124" width="26" height="14" rx="4" fill="#fde047" />
      <circle cx="332" cy="131" r="8" fill="#fde047" />
      <circle cx="358" cy="131" r="8" fill="#fde047" />
    </Frame>
  ),
  'p5-lighthouse-7': () => (
    <Frame bg="#f8fafc" border="#cbd5e1">
      <circle cx="132" cy="130" r="42" fill="#e2e8f0" stroke="#334155" strokeWidth="5" strokeDasharray="12 6" />
      <circle cx="132" cy="130" r="14" fill="#475569" />
      <circle cx="212" cy="130" r="34" fill="#dbeafe" stroke="#0284c7" strokeWidth="4" strokeDasharray="10 5" />
      <circle cx="212" cy="130" r="12" fill="#0369a1" />
      <path d="M268 130 L344 130" stroke="#d97706" strokeWidth="8" strokeLinecap="round" />
      <circle cx="268" cy="130" r="12" fill="none" stroke="#d97706" strokeWidth="5" />
    </Frame>
  ),
  'p5-lighthouse-8': () => (
    <Frame bg="#0f172a" border="#38bdf8">
      <path d="M0 198 Q80 184 160 198 T320 198 T400 198 L400 260 L0 260 Z" fill="#0284c7" />
      <LighthouseTower x={100} y={54} lit={true} />
      <polygon points="244,202 312,202 298,218 256,218" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
      <polygon points="274,170 274,200 302,194" fill="#ef4444" />
      <polygon points="326,206 376,206 366,218 334,218" fill="#fde047" stroke="#1e293b" strokeWidth="2" />
      <polygon points="348,182 348,204 370,198" fill="#38bdf8" />
    </Frame>
  ),
};
