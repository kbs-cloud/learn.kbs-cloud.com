import type { ReactNode } from 'react';

function SceneBg({
  sky = '#f0f9ff',
  ground,
  children,
}: {
  sky?: string;
  ground?: string;
  children: ReactNode;
}) {
  return (
    <>
      <rect x="0" y="0" width="400" height="260" rx="14" fill={sky} />
      {ground && <rect x="0" y="190" width="400" height="70" fill={ground} />}
      {children}
      <rect
        x="2"
        y="2"
        width="396"
        height="256"
        rx="12"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="2"
      />
    </>
  );
}

function Sun({ cx = 335, cy = 50, r = 22 }: { cx?: number; cy?: number; r?: number }) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g>
      {rays.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={cx + Math.cos(rad) * (r + 5)}
            y1={cy + Math.sin(rad) * (r + 5)}
            x2={cx + Math.cos(rad) * (r + 12)}
            y2={cy + Math.sin(rad) * (r + 12)}
            stroke="#f59e0b"
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={r} fill="#fde047" stroke="#d97706" strokeWidth="2.5" />
    </g>
  );
}

function Cloud({ x = 80, y = 50, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-34,10 C-44,10 -48,2 -44,-6 C-40,-14 -30,-15 -24,-10 C-20,-22 -6,-24 4,-17 C12,-24 28,-19 30,-7 C40,-5 44,4 38,11 C34,15 26,15 20,15 L-26,15 C-30,15 -32,12 -34,10 Z"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="2"
      />
    </g>
  );
}

function Coin({
  cx,
  cy,
  r,
  label,
  fill = '#e2e8f0',
}: {
  cx: number;
  cy: number;
  r: number;
  label: string;
  fill?: string;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#475569" strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r={r - 4} fill="none" stroke="#94a3b8" strokeWidth="1.2" />
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fontSize={r > 20 ? '12' : '10'}
        fontWeight="bold"
        fill="#1e293b"
      >
        {label}
      </text>
    </g>
  );
}

function LemonadeStand({ x = 110, y = 92 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="12" y="28" width="8" height="80" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
      <rect x="160" y="28" width="8" height="80" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
      <rect x="0" y="0" width="180" height="32" rx="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
      <text x="90" y="21" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#854d0e">
        LEMONADE 25¢
      </text>
      <rect x="6" y="72" width="168" height="44" rx="4" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
      <rect x="2" y="66" width="176" height="10" rx="3" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
    </g>
  );
}

function Pitcher({ x = 235, y = 132 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M24,6 C34,6 36,22 24,24" fill="none" stroke="#64748b" strokeWidth="3" />
      <rect x="0" y="0" width="24" height="30" rx="4" fill="#fef9c3" stroke="#475569" strokeWidth="2" />
      <rect x="2" y="10" width="20" height="18" rx="2" fill="#fde047" />
      <circle cx="12" cy="18" r="4" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
    </g>
  );
}

function VolcanoCone({
  magmaLevel = 120,
  erupting = false,
  lavaFlow = false,
}: {
  magmaLevel?: number;
  erupting?: boolean;
  lavaFlow?: boolean;
}) {
  return (
    <g>
      <path
        d="M55,220 L165,88 L235,88 L345,220 Z"
        fill="#78716c"
        stroke="#44403c"
        strokeWidth="2.5"
      />
      <path
        d="M178,220 L185,88 L215,88 L222,220 Z"
        fill="#44403c"
      />
      <ellipse cx="200" cy="222" rx="70" ry="22" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <rect x="188" y={magmaLevel} width="24" height={220 - magmaLevel} fill="#f97316" />
      {erupting && (
        <g>
          <circle cx="200" cy="65" r="22" fill="#94a3b8" opacity="0.85" />
          <circle cx="176" cy="52" r="18" fill="#cbd5e1" opacity="0.85" />
          <circle cx="226" cy="54" r="19" fill="#94a3b8" opacity="0.85" />
          <circle cx="200" cy="38" r="24" fill="#64748b" opacity="0.75" />
          <path d="M192,88 L184,60 M200,88 L200,52 M208,88 L218,62" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {lavaFlow && (
        <path
          d="M185,88 C168,118 156,146 130,185 C120,200 105,212 95,220 L118,220 C134,195 162,145 182,95 Z"
          fill="#f97316"
          stroke="#dc2626"
          strokeWidth="2"
        />
      )}
    </g>
  );
}

function PaperBoat({
  x = 200,
  y = 160,
  color = '#ffffff',
  wide = false,
  tilted = false,
  tallSail = false,
}: {
  x?: number;
  y?: number;
  color?: string;
  wide?: boolean;
  tilted?: boolean;
  tallSail?: boolean;
}) {
  const rot = tilted ? 'rotate(-28)' : '';
  const hullW = wide ? 44 : 34;
  const sailH = tallSail ? -54 : -36;
  return (
    <g transform={`translate(${x}, ${y}) ${rot}`}>
      <polygon
        points={`-${hullW},0 ${hullW},0 ${hullW - 12},18 -${hullW - 12},18`}
        fill={color}
        stroke="#334155"
        strokeWidth="2"
      />
      <polygon
        points={`-2,0 -2,${sailH} 22,-4`}
        fill="#f8fafc"
        stroke="#334155"
        strokeWidth="2"
      />
      <line x1="-2" y1="0" x2="-2" y2={sailH} stroke="#1e293b" strokeWidth="2" />
    </g>
  );
}

function WaterWaves({ y = 175 }: { y?: number }) {
  return (
    <g>
      <rect x="0" y={y} width="400" height={260 - y} fill="#38bdf8" opacity="0.45" />
      <path
        d={`M0,${y} Q25,${y - 8} 50,${y} T100,${y} T150,${y} T200,${y} T250,${y} T300,${y} T350,${y} T400,${y}`}
        fill="none"
        stroke="#0284c7"
        strokeWidth="2.5"
      />
      <path
        d={`M15,${y + 22} Q40,${y + 15} 65,${y + 22} M130,${y + 28} Q155,${y + 21} 180,${y + 28} M260,${y + 20} Q285,${y + 13} 310,${y + 20}`}
        fill="none"
        stroke="#0369a1"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

function Pyramid({ x, y, w, h, fill = '#fbbf24' }: { x: number; y: number; w: number; h: number; fill?: string }) {
  return (
    <g>
      <polygon
        points={`${x},${y - h} ${x - w / 2},${y} ${x + w / 6},${y}`}
        fill={fill}
        stroke="#92400e"
        strokeWidth="2"
      />
      <polygon
        points={`${x},${y - h} ${x + w / 6},${y} ${x + w / 2},${y}`}
        fill="#d97706"
        stroke="#92400e"
        strokeWidth="2"
      />
    </g>
  );
}

function HexCell({
  cx,
  cy,
  r = 20,
  fill = '#fde047',
  stroke = '#b45309',
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const pts = [0, 60, 120, 180, 240, 300]
    .map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
    })
    .join(' ');
  return <polygon points={pts} fill={fill} stroke={stroke} strokeWidth="2.2" />;
}

function Honeybee({ x = 200, y = 120, scale = 1, flip = false }: { x?: number; y?: number; scale?: number; flip?: boolean }) {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      <ellipse cx="-4" cy="-14" rx="9" ry="12" fill="#e0f2fe" stroke="#64748b" strokeWidth="1.5" transform="rotate(-18 -4 -14)" />
      <ellipse cx="6" cy="-14" rx="8" ry="11" fill="#f0f9ff" stroke="#64748b" strokeWidth="1.5" transform="rotate(15 6 -14)" />
      <ellipse cx="0" cy="0" rx="18" ry="11" fill="#facc15" stroke="#1e293b" strokeWidth="2" />
      <path d="M-6,-10 L-6,10 M2,-11 L2,11 M10,-9 L10,9" stroke="#1e293b" strokeWidth="3.5" />
      <circle cx="-18" cy="-1" r="7" fill="#1e293b" />
      <circle cx="-20" cy="-3" r="2" fill="#ffffff" />
      <path d="M-21,-7 L-26,-14 M-17,-7 L-19,-15" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function PieSliceCircle({
  cx = 200,
  cy = 130,
  r = 66,
  total,
  shaded,
  fill = '#f43f5e',
  empty = '#fef3c7',
}: {
  cx?: number;
  cy?: number;
  r?: number;
  total: number;
  shaded: number;
  fill?: string;
  empty?: string;
}) {
  const slices = Array.from({ length: total }, (_, i) => {
    const startAngle = (i * 2 * Math.PI) / total - Math.PI / 2;
    const endAngle = ((i + 1) * 2 * Math.PI) / total - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = 1 / total > 0.5 ? 1 : 0;
    const d = `M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${largeArc},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z`;
    return (
      <path
        key={i}
        d={d}
        fill={i < shaded ? fill : empty}
        stroke="#78350f"
        strokeWidth="2.5"
      />
    );
  });
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 8} fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
      {slices}
    </g>
  );
}

export const EXTRA_SCENES_P34: Record<string, () => ReactNode> = {
  // =========================================================================
  // BOOK 1: Mia's Lemonade Stand
  // =========================================================================
  'p34-lemonade-cover': () => (
    <SceneBg sky="#fefce8" ground="#86efac">
      <Sun cx={340} cy={48} r={22} />
      <Cloud x={75} y={48} scale={0.9} />
      <LemonadeStand x={110} y={84} />
      <Pitcher x={165} y={120} />
      <rect x="208" y="132" width="16" height="18" rx="2" fill="#fef08a" stroke="#475569" strokeWidth="1.8" />
      <Coin cx={70} cy={222} r={18} label="25¢" />
      <Coin cx={330} cy={222} r={15} label="10¢" />
    </SceneBg>
  ),
  'p34-lemonade-1': () => (
    <SceneBg sky="#f0f9ff" ground="#bbf7d0">
      <Sun cx={330} cy={50} r={22} />
      <LemonadeStand x={110} y={82} />
      <Pitcher x={145} y={118} />
      <rect x="190" y="128" width="16" height="20" rx="2" fill="#ffffff" stroke="#475569" strokeWidth="1.8" />
      <rect x="214" y="128" width="16" height="20" rx="2" fill="#ffffff" stroke="#475569" strokeWidth="1.8" />
    </SceneBg>
  ),
  'p34-lemonade-2': () => (
    <SceneBg sky="#fef9c3" ground="#fde68a">
      <rect x="65" y="45" width="270" height="170" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <Coin cx={125} cy={120} r={32} label="25¢" />
      <Coin cx={210} cy={120} r={22} label="10¢" />
      <Coin cx={280} cy={120} r={26} label="5¢" />
      <text x="125" y="172" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#334155">Quarter</text>
      <text x="210" y="172" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#334155">Dime</text>
      <text x="280" y="172" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#334155">Nickel</text>
    </SceneBg>
  ),
  'p34-lemonade-3': () => (
    <SceneBg sky="#f0f9ff" ground="#86efac">
      <Sun cx={60} cy={52} r={20} />
      <LemonadeStand x={35} y={84} />
      <Pitcher x={95} y={120} />
      <rect x="265" y="100" width="96" height="96" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <Coin cx={313} cy={140} r={26} label="25¢" />
      <text x="313" y="182" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0f172a">1 Cup = 25¢</text>
    </SceneBg>
  ),
  'p34-lemonade-4': () => (
    <SceneBg sky="#eff6ff" ground="#dcfce7">
      <rect x="42" y="50" width="120" height="58" rx="6" fill="#bbf7d0" stroke="#15803d" strokeWidth="2.5" />
      <text x="102" y="86" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#14532d">$1.00</text>
      <text x="200" y="86" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#334155">−</text>
      <rect x="235" y="50" width="120" height="58" rx="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
      <text x="295" y="86" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#713f12">50¢ (2 cups)</text>
      <text x="200" y="142" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#0f172a">Change Back:</text>
      <Coin cx={168} cy={186} r={26} label="25¢" />
      <Coin cx={232} cy={186} r={26} label="25¢" />
    </SceneBg>
  ),
  'p34-lemonade-5': () => (
    <SceneBg sky="#fefce8" ground="#bbf7d0">
      <rect x="55" y="45" width="290" height="165" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <Coin cx={115} cy={112} r={22} label="10¢" />
      <text x="155" y="118" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#334155">+</text>
      <Coin cx={195} cy={112} r={22} label="10¢" />
      <text x="235" y="118" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#334155">+</text>
      <Coin cx={278} cy={112} r={25} label="5¢" />
      <text x="200" y="176" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#0369a1">= 25¢ (1 Cup!)</text>
    </SceneBg>
  ),
  'p34-lemonade-6': () => (
    <SceneBg sky="#f8fafc" ground="#fde68a">
      <rect x="90" y="48" width="220" height="142" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.5" />
      <Coin cx={145} cy={95} r={22} label="25¢" />
      <Coin cx={200} cy={95} r={22} label="25¢" />
      <Coin cx={255} cy={95} r={18} label="10¢" />
      <Coin cx={165} cy={148} r={20} label="5¢" />
      <Coin cx={225} cy={148} r={22} label="25¢" />
      <text x="200" y="226" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#78350f">
        Total Earned: $6.00
      </text>
    </SceneBg>
  ),
  'p34-lemonade-7': () => (
    <SceneBg sky="#f0fdf4" ground="#dcfce7">
      <rect x="50" y="55" width="300" height="150" rx="12" fill="#ffffff" stroke="#86efac" strokeWidth="2.5" />
      <text x="200" y="96" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#1e293b">$6.00 Earned</text>
      <text x="200" y="128" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#dc2626">− $2.00 Supplies</text>
      <line x1="95" y1="142" x2="305" y2="142" stroke="#334155" strokeWidth="2.5" />
      <text x="200" y="178" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#15803d">$4.00 Profit!</text>
    </SceneBg>
  ),
  'p34-lemonade-8': () => (
    <SceneBg sky="#fefce8" ground="#86efac">
      <Sun cx={200} cy={46} r={20} />
      <rect x="60" y="88" width="120" height="100" rx="10" fill="#ffffff" stroke="#eab308" strokeWidth="2.5" />
      <text x="120" y="122" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#334155">Mia</text>
      <text x="120" y="160" textAnchor="middle" fontSize="26" fontWeight="bold" fill="#15803d">$2.00</text>
      <rect x="220" y="88" width="120" height="100" rx="10" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" />
      <text x="280" y="122" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#334155">Leo</text>
      <text x="280" y="160" textAnchor="middle" fontSize="26" fontWeight="bold" fill="#15803d">$2.00</text>
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 2: Inside a Volcano
  // =========================================================================
  'p34-volcano-cover': () => (
    <SceneBg sky="#fef2f2" ground="#57534e">
      <Cloud x={72} y={48} scale={0.85} />
      <VolcanoCone magmaLevel={88} erupting lavaFlow />
    </SceneBg>
  ),
  'p34-volcano-1': () => (
    <SceneBg sky="#e0f2fe">
      <Sun cx={335} cy={46} r={20} />
      <rect x="0" y="120" width="400" height="36" fill="#4ade80" />
      <rect x="0" y="150" width="400" height="45" fill="#78716c" />
      <rect x="0" y="195" width="400" height="65" fill="#ea580c" />
      <text x="200" y="178" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#ffffff">Earth&apos;s Solid Crust</text>
      <text x="200" y="232" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#fef08a">Hot Underground Rock</text>
    </SceneBg>
  ),
  'p34-volcano-2': () => (
    <SceneBg sky="#f1f5f9" ground="#78716c">
      <VolcanoCone magmaLevel={165} />
      <circle cx="185" cy="218" r="5" fill="#fde047" />
      <circle cx="215" cy="214" r="6" fill="#fde047" />
      <text x="200" y="250" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#ffffff">Magma Chamber</text>
    </SceneBg>
  ),
  'p34-volcano-3': () => (
    <SceneBg sky="#e0f2fe" ground="#57534e">
      <VolcanoCone magmaLevel={105} />
      <path d="M200,195 L200,115 M192,130 L200,115 L208,130" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />
    </SceneBg>
  ),
  'p34-volcano-4': () => (
    <SceneBg sky="#f1f5f9" ground="#57534e">
      <VolcanoCone magmaLevel={88} erupting />
    </SceneBg>
  ),
  'p34-volcano-5': () => (
    <SceneBg sky="#fff7ed" ground="#44403c">
      <VolcanoCone magmaLevel={88} lavaFlow />
      <text x="102" y="154" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#dc2626">LAVA</text>
      <text x="200" y="252" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#fef08a">MAGMA</text>
    </SceneBg>
  ),
  'p34-volcano-6': () => (
    <SceneBg sky="#e0f2fe" ground="#44403c">
      <Sun cx={335} cy={48} r={20} />
      <polygon points="50,220 165,86 235,86 350,220" fill="#57534e" stroke="#292524" strokeWidth="2.5" />
      <path d="M90,220 L172,118 L228,118 L310,220" fill="none" stroke="#a8a29e" strokeWidth="4" />
      <path d="M125,220 L178,150 L222,150 L275,220" fill="none" stroke="#d6d3d1" strokeWidth="3" />
    </SceneBg>
  ),
  'p34-volcano-7': () => (
    <SceneBg sky="#e0f2fe">
      <Sun cx={335} cy={48} r={20} />
      <Cloud x={85} y={48} scale={0.9} />
      <WaterWaves y={165} />
      <polygon points="115,180 185,105 215,105 285,180" fill="#57534e" stroke="#292524" strokeWidth="2.5" />
      <path d="M135,165 Q200,152 265,165 L265,180 L135,180 Z" fill="#4ade80" />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 3: The Paper Boat Race
  // =========================================================================
  'p34-boat-cover': () => (
    <SceneBg sky="#e0f2fe">
      <Sun cx={335} cy={48} r={20} />
      <Cloud x={90} y={46} scale={0.9} />
      <WaterWaves y={160} />
      <PaperBoat x={145} y={156} color="#fef08a" wide />
      <PaperBoat x={265} y={166} color="#fbcfe8" wide />
    </SceneBg>
  ),
  'p34-boat-1': () => (
    <SceneBg sky="#f0f9ff" ground="#86efac">
      <Sun cx={335} cy={48} r={20} />
      <WaterWaves y={180} />
      <PaperBoat x={200} y={156} color="#ffffff" tallSail />
    </SceneBg>
  ),
  'p34-boat-2': () => (
    <SceneBg sky="#e0f2fe">
      <Cloud x={110} y={50} scale={1} />
      <path d="M40,85 Q95,75 130,90" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <WaterWaves y={168} />
      <PaperBoat x={200} y={172} color="#e2e8f0" tilted tallSail />
    </SceneBg>
  ),
  'p34-boat-3': () => (
    <SceneBg sky="#fefce8" ground="#e2e8f0">
      <rect x="75" y="45" width="250" height="165" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <PaperBoat x={200} y={136} color="#bfdbfe" wide />
      <text x="200" y="190" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1e3a8a">
        Design #2: Wider Hull
      </text>
    </SceneBg>
  ),
  'p34-boat-4': () => (
    <SceneBg sky="#e0f2fe">
      <WaterWaves y={162} />
      <PaperBoat x={200} y={166} color="#bfdbfe" wide tilted />
      <circle cx="176" cy="172" r="4" fill="#0284c7" />
      <circle cx="185" cy="176" r="3" fill="#0284c7" />
    </SceneBg>
  ),
  'p34-boat-5': () => (
    <SceneBg sky="#f0fdf4" ground="#bbf7d0">
      <rect x="65" y="50" width="270" height="150" rx="12" fill="#ffffff" stroke="#4ade80" strokeWidth="2.5" />
      <text x="200" y="102" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#166534">Test → Fix → Try Again</text>
      <PaperBoat x={125} y={156} color="#e2e8f0" />
      <text x="200" y="158" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#334155">→</text>
      <PaperBoat x={275} y={156} color="#fde047" wide />
    </SceneBg>
  ),
  'p34-boat-6': () => (
    <SceneBg sky="#fefce8" ground="#f1f5f9">
      <rect x="70" y="42" width="260" height="170" rx="10" fill="#ffffff" stroke="#eab308" strokeWidth="2.5" />
      <PaperBoat x={200} y={132} color="#fef08a" wide />
      <text x="200" y="188" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#854d0e">
        Waxed Hull + Low Sail
      </text>
    </SceneBg>
  ),
  'p34-boat-7': () => (
    <SceneBg sky="#e0f2fe">
      <Sun cx={340} cy={46} r={20} />
      <WaterWaves y={155} />
      <PaperBoat x={100} y={168} color="#fca5a5" />
      <PaperBoat x={205} y={154} color="#fef08a" wide />
      <PaperBoat x={305} y={172} color="#a7f3d0" />
    </SceneBg>
  ),
  'p34-boat-8': () => (
    <SceneBg sky="#f0f9ff">
      <Sun cx={65} cy={48} r={20} />
      <WaterWaves y={165} />
      <rect x="130" y="96" width="140" height="16" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="2" />
      <rect x="140" y="112" width="10" height="60" fill="#78350f" />
      <rect x="250" y="112" width="10" height="60" fill="#78350f" />
      <text x="200" y="88" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#92400e">FINISH</text>
      <PaperBoat x={200} y={162} color="#fef08a" wide />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 4: Wonders of Ancient Egypt
  // =========================================================================
  'p34-egypt-cover': () => (
    <SceneBg sky="#fef3c7" ground="#fde68a">
      <Sun cx={330} cy={52} r={24} />
      <Pyramid x={145} y={190} w={150} h={105} />
      <Pyramid x={255} y={190} w={110} h={78} />
      <path d="M0,218 Q120,206 240,222 T400,218 L400,260 L0,260 Z" fill="#38bdf8" />
    </SceneBg>
  ),
  'p34-egypt-1': () => (
    <SceneBg sky="#fef9c3" ground="#fcd34d">
      <Sun cx={335} cy={48} r={22} />
      <path d="M165,110 C190,150 155,190 190,260 L235,260 C205,190 235,150 205,110 Z" fill="#0ea5e9" />
      <rect x="145" y="185" width="24" height="25" fill="#4ade80" />
      <rect x="228" y="185" width="24" height="25" fill="#4ade80" />
    </SceneBg>
  ),
  'p34-egypt-2': () => (
    <SceneBg sky="#e0f2fe" ground="#fde68a">
      <rect x="0" y="175" width="400" height="30" fill="#78350f" />
      <rect x="0" y="205" width="400" height="55" fill="#0284c7" />
      <path d="M90,175 L90,138 M130,175 L130,136 M270,175 L270,138 M310,175 L310,136" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
    </SceneBg>
  ),
  'p34-egypt-3': () => (
    <SceneBg sky="#fefce8" ground="#fde68a">
      <circle cx="200" cy="145" r="42" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
      <path d="M160,122 L175,68 L225,68 L240,122 Z" fill="#eab308" stroke="#78350f" strokeWidth="2.5" />
      <line x1="170" y1="88" x2="230" y2="88" stroke="#1d4ed8" strokeWidth="6" />
      <line x1="164" y1="106" x2="236" y2="106" stroke="#1d4ed8" strokeWidth="6" />
    </SceneBg>
  ),
  'p34-egypt-4': () => (
    <SceneBg sky="#fef3c7" ground="#fcd34d">
      <Sun cx={65} cy={52} r={22} />
      <Pyramid x={200} y={196} w={210} h={132} />
    </SceneBg>
  ),
  'p34-egypt-5': () => (
    <SceneBg sky="#fef9c3" ground="#fde68a">
      <polygon points="90,190 310,190 310,120" fill="#d97706" stroke="#78350f" strokeWidth="2" />
      <rect x="175" y="138" width="44" height="32" fill="#e7e5e4" stroke="#57534e" strokeWidth="2" transform="rotate(-17 197 154)" />
    </SceneBg>
  ),
  'p34-egypt-6': () => (
    <SceneBg sky="#fefce8" ground="#e7e5e4">
      <rect x="60" y="40" width="280" height="175" rx="8" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
      <circle cx="120" cy="105" r="18" fill="none" stroke="#92400e" strokeWidth="3" />
      <circle cx="120" cy="105" r="6" fill="#0284c7" />
      <polygon points="200,85 180,125 220,125" fill="#d97706" stroke="#78350f" strokeWidth="2" />
      <path d="M265,92 Q285,82 295,105 Q275,112 265,125" fill="none" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="95" y1="162" x2="305" y2="162" stroke="#b45309" strokeWidth="3" />
    </SceneBg>
  ),
  'p34-egypt-7': () => (
    <SceneBg sky="#fffbeb" ground="#fde68a">
      <rect x="85" y="55" width="230" height="140" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
      <circle cx="85" cy="125" r="14" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
      <circle cx="315" cy="125" r="14" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
      <line x1="120" y1="95" x2="280" y2="95" stroke="#78350f" strokeWidth="3" />
      <line x1="120" y1="122" x2="265" y2="122" stroke="#78350f" strokeWidth="3" />
      <line x1="120" y1="149" x2="275" y2="149" stroke="#78350f" strokeWidth="3" />
    </SceneBg>
  ),
  'p34-egypt-8': () => (
    <SceneBg sky="#e0f2fe" ground="#fde68a">
      <Sun cx={335} cy={48} r={20} />
      <Pyramid x={135} y={190} w={130} h={92} />
      <Pyramid x={255} y={190} w={100} h={70} />
      <rect x="165" y="205" width="70" height="36" rx="4" fill="#ffffff" stroke="#92400e" strokeWidth="2" />
      <text x="200" y="228" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#78350f">4,500+ Years</text>
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 5: The Secret Life of Honeybees
  // =========================================================================
  'p34-bees-cover': () => (
    <SceneBg sky="#fefce8" ground="#86efac">
      <Sun cx={60} cy={48} r={20} />
      <HexCell cx={200} cy={112} r={24} />
      <HexCell cx={238} cy={134} r={24} fill="#facc15" />
      <HexCell cx={162} cy={134} r={24} fill="#facc15" />
      <Honeybee x={198} y={110} scale={1.15} />
    </SceneBg>
  ),
  'p34-bees-1': () => (
    <SceneBg sky="#f0fdf4" ground="#4ade80">
      <rect x="135" y="72" width="130" height="122" rx="14" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
      <ellipse cx="200" cy="166" rx="16" ry="12" fill="#451a03" />
      <Honeybee x={140} y={100} scale={0.75} />
      <Honeybee x={265} y={118} scale={0.75} flip />
      <Honeybee x={200} y={52} scale={0.85} />
    </SceneBg>
  ),
  'p34-bees-2': () => (
    <SceneBg sky="#fffbeb">
      {[
        [156, 95],
        [200, 95],
        [244, 95],
        [178, 134],
        [222, 134],
        [156, 173],
        [200, 173],
        [244, 173],
      ].map(([cx, cy], i) => (
        <HexCell key={i} cx={cx} cy={cy} r={24} fill={i % 2 === 0 ? '#fde047' : '#facc15'} />
      ))}
    </SceneBg>
  ),
  'p34-bees-3': () => (
    <SceneBg sky="#f0f9ff" ground="#86efac">
      <Sun cx={335} cy={48} r={20} />
      <line x1="200" y1="200" x2="200" y2="128" stroke="#16a34a" strokeWidth="4" />
      <circle cx="182" cy="115" r="14" fill="#f472b6" />
      <circle cx="218" cy="115" r="14" fill="#f472b6" />
      <circle cx="200" cy="96" r="14" fill="#f472b6" />
      <circle cx="200" cy="134" r="14" fill="#f472b6" />
      <circle cx="200" cy="115" r="12" fill="#facc15" />
      <Honeybee x={242} y={88} scale={0.95} />
    </SceneBg>
  ),
  'p34-bees-4': () => (
    <SceneBg sky="#fefce8" ground="#86efac">
      <circle cx="110" cy="150" r="24" fill="#f472b6" />
      <circle cx="110" cy="150" r="10" fill="#facc15" />
      <circle cx="290" cy="150" r="24" fill="#c084fc" />
      <circle cx="290" cy="150" r="10" fill="#facc15" />
      <path d="M125,132 Q200,72 275,132" fill="none" stroke="#eab308" strokeWidth="3" strokeDasharray="6 6" />
      <Honeybee x={200} y={98} scale={0.95} flip />
    </SceneBg>
  ),
  'p34-bees-5': () => (
    <SceneBg sky="#fffbeb">
      <path
        d="M140,130 C140,85 200,85 200,130 C200,175 260,175 260,130 C260,85 200,85 200,130 C200,175 140,175 140,130 Z"
        fill="none"
        stroke="#d97706"
        strokeWidth="3"
        strokeDasharray="6 5"
      />
      <Honeybee x={200} y={130} scale={1.1} />
      <text x="200" y="218" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#92400e">
        Figure-8 Waggle Dance
      </text>
    </SceneBg>
  ),
  'p34-bees-6': () => (
    <SceneBg sky="#eff6ff" ground="#bbf7d0">
      <Sun cx={85} cy={56} r={22} />
      <line x1="108" y1="74" x2="265" y2="165" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 5" />
      <Honeybee x={185} y={120} scale={1} flip />
      <circle cx="290" cy="175" r="16" fill="#f472b6" />
      <circle cx="290" cy="175" r="7" fill="#facc15" />
    </SceneBg>
  ),
  'p34-bees-7': () => (
    <SceneBg sky="#fefce8">
      <HexCell cx={160} cy={120} r={28} fill="#f59e0b" />
      <HexCell cx={208} cy={120} r={28} fill="#fbbf24" />
      <HexCell cx={256} cy={120} r={28} fill="#fef3c7" />
      <text x="208" y="192" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#78350f">
        Sealed Golden Honey
      </text>
    </SceneBg>
  ),
  'p34-bees-8': () => (
    <SceneBg sky="#f0fdf4" ground="#4ade80">
      <Sun cx={335} cy={46} r={20} />
      <circle cx="110" cy="155" r="18" fill="#fb7185" />
      <circle cx="110" cy="155" r="7" fill="#fde047" />
      <circle cx="200" cy="145" r="20" fill="#a78bfa" />
      <circle cx="200" cy="145" r="8" fill="#fde047" />
      <circle cx="290" cy="155" r="18" fill="#38bdf8" />
      <circle cx="290" cy="155" r="7" fill="#fde047" />
      <Honeybee x={155} y={98} scale={0.85} />
      <Honeybee x={255} y={92} scale={0.85} flip />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 6: Fraction Bakery
  // =========================================================================
  'p34-bakery-cover': () => (
    <SceneBg sky="#fdf2f8" ground="#fbcfe8">
      <PieSliceCircle cx={125} cy={125} r={54} total={2} shaded={1} fill="#ec4899" />
      <PieSliceCircle cx={275} cy={125} r={54} total={4} shaded={3} fill="#f43f5e" />
      <text x="125" y="224" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#831843">1/2</text>
      <text x="275" y="224" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#831843">3/4</text>
    </SceneBg>
  ),
  'p34-bakery-1': () => (
    <SceneBg sky="#fff1f2" ground="#fde68a">
      <PieSliceCircle cx={200} cy={125} r={66} total={1} shaded={1} fill="#e11d48" />
      <text x="200" y="228" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#881337">1 Whole Berry Pie</text>
    </SceneBg>
  ),
  'p34-bakery-2': () => (
    <SceneBg sky="#fdf2f8" ground="#fef3c7">
      <PieSliceCircle cx={200} cy={125} r={66} total={2} shaded={1} fill="#e11d48" />
      <text x="200" y="228" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#881337">1/2 + 1/2 = 1 Whole</text>
    </SceneBg>
  ),
  'p34-bakery-3': () => (
    <SceneBg sky="#f8fafc" ground="#e2e8f0">
      <rect x="115" y="45" width="170" height="165" rx="12" fill="#ffffff" stroke="#ec4899" strokeWidth="2.5" />
      <text x="200" y="102" textAnchor="middle" fontSize="34" fontWeight="bold" fill="#db2777">1</text>
      <line x1="168" y1="118" x2="232" y2="118" stroke="#1e293b" strokeWidth="4" />
      <text x="200" y="160" textAnchor="middle" fontSize="34" fontWeight="bold" fill="#0284c7">2</text>
      <text x="200" y="192" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#475569">
        Numerator / Denominator
      </text>
    </SceneBg>
  ),
  'p34-bakery-4': () => (
    <SceneBg sky="#fefce8" ground="#fde68a">
      <PieSliceCircle cx={200} cy={125} r={66} total={3} shaded={1} fill="#facc15" />
      <text x="200" y="228" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#854d0e">1/3 of a Lemon Tart</text>
    </SceneBg>
  ),
  'p34-bakery-5': () => (
    <SceneBg sky="#f0fdf4" ground="#dcfce7">
      <PieSliceCircle cx={200} cy={125} r={66} total={4} shaded={2} fill="#22c55e" />
      <text x="200" y="228" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#166534">2/4 (Two Quarters)</text>
    </SceneBg>
  ),
  'p34-bakery-6': () => (
    <SceneBg sky="#fdf2f8" ground="#fce7f3">
      <PieSliceCircle cx={120} cy={122} r={54} total={2} shaded={1} fill="#ec4899" />
      <text x="200" y="130" textAnchor="middle" fontSize="28" fontWeight="bold" fill="#831843">=</text>
      <PieSliceCircle cx={280} cy={122} r={54} total={4} shaded={2} fill="#ec4899" />
      <text x="200" y="226" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#831843">1/2 = 2/4 (Equivalent!)</text>
    </SceneBg>
  ),
  'p34-bakery-7': () => (
    <SceneBg sky="#fffbeb" ground="#fde68a">
      <PieSliceCircle cx={200} cy={125} r={66} total={8} shaded={5} fill="#78350f" />
      <text x="200" y="228" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#451a03">5/8 Cake Remaining</text>
    </SceneBg>
  ),
  'p34-bakery-8': () => (
    <SceneBg sky="#fdf2f8" ground="#fbcfe8">
      <PieSliceCircle cx={88} cy={125} r={42} total={2} shaded={1} fill="#ec4899" />
      <PieSliceCircle cx={200} cy={125} r={42} total={3} shaded={2} fill="#f59e0b" />
      <PieSliceCircle cx={312} cy={125} r={42} total={4} shaded={3} fill="#0ea5e9" />
      <text x="88" y="205" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#334155">1/2</text>
      <text x="200" y="205" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#334155">2/3</text>
      <text x="312" y="205" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#334155">3/4</text>
    </SceneBg>
  ),
};
