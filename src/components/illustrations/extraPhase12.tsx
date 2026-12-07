import type { ReactNode } from 'react';

function SceneBg({
  sky = '#f0f9ff',
  ground,
  groundY = 190,
  children,
}: {
  sky?: string;
  ground?: string;
  groundY?: number;
  children: ReactNode;
}) {
  return (
    <>
      <rect x="0" y="0" width="400" height="260" rx="14" fill={sky} />
      {ground && <rect x="0" y={groundY} width="400" height={260 - groundY} fill={ground} />}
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

function Sun({ cx = 338, cy = 48, r = 22 }: { cx?: number; cy?: number; r?: number }) {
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
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={r} fill="#fde047" stroke="#d97706" strokeWidth="2.5" />
    </g>
  );
}

function Cloud({ x = 80, y = 48, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-32,10 C-42,10 -46,2 -42,-6 C-38,-14 -28,-16 -22,-10 C-18,-22 -4,-24 6,-16 C14,-24 30,-18 32,-6 C40,-4 44,6 36,12 C32,15 24,15 18,15 L-24,15 C-28,15 -30,12 -32,10 Z"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="2"
      />
    </g>
  );
}

function StarShape({
  cx,
  cy,
  r = 10,
  fill = '#fde047',
  stroke = '#ca8a04',
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = (i * Math.PI) / 5 - Math.PI / 2;
    const radLen = i % 2 === 0 ? r : r * 0.45;
    pts.push(`${(cx + Math.cos(rad) * radLen).toFixed(1)},${(cy + Math.sin(rad) * radLen).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />;
}

function CrescentMoon({ cx = 320, cy = 58, r = 24 }: { cx?: number; cy?: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#fef08a" stroke="#eab308" strokeWidth="2" />
      <circle cx={cx + 10} cy={cy - 4} r={r * 0.85} fill="#1e1b4b" />
    </g>
  );
}

function DogFigure({ x = 150, y = 155, scale = 1, sleeping = false }: { x?: number; y?: number; scale?: number; sleeping?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Tail */}
      <path d="M-38,-6 Q-56,-22 -48,-32" fill="none" stroke="#92400e" strokeWidth="7" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="0" cy="0" rx="40" ry="24" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
      {/* Belly */}
      <ellipse cx="4" cy="8" rx="22" ry="12" fill="#fde68a" />
      {/* Legs */}
      <rect x="-26" y="14" width="11" height="22" rx="5" fill="#b45309" stroke="#78350f" strokeWidth="2" />
      <rect x="14" y="14" width="11" height="22" rx="5" fill="#b45309" stroke="#78350f" strokeWidth="2" />
      {/* Head */}
      <circle cx="34" cy="-18" r="21" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
      {/* Floppy ear */}
      <ellipse cx="22" cy="-14" rx="8" ry="15" fill="#92400e" stroke="#78350f" strokeWidth="2" />
      {/* Snout */}
      <ellipse cx="46" cy="-13" rx="11" ry="8" fill="#fde68a" stroke="#78350f" strokeWidth="2" />
      <circle cx="53" cy="-16" r="3.5" fill="#1e293b" />
      {sleeping ? (
        <path d="M36,-22 Q41,-19 45,-22" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <circle cx="40" cy="-23" r="3" fill="#1e293b" />
      )}
      {/* Collar */}
      <path d="M20,-4 Q32,4 44,-3" fill="none" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function FrogFigure({ x = 270, y = 175, scale = 1, sleeping = false }: { x?: number; y?: number; scale?: number; sleeping?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Back legs */}
      <ellipse cx="-16" cy="8" rx="10" ry="6" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
      <ellipse cx="16" cy="8" rx="10" ry="6" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
      {/* Body */}
      <ellipse cx="0" cy="2" rx="18" ry="13" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
      <ellipse cx="0" cy="5" rx="11" ry="7" fill="#bbf7d0" />
      {/* Eyes */}
      <circle cx="-8" cy="-10" r="6" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
      <circle cx="8" cy="-10" r="6" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
      <circle cx="-8" cy="-10" r="3.2" fill="#ffffff" />
      <circle cx="8" cy="-10" r="3.2" fill="#ffffff" />
      {sleeping ? (
        <>
          <line x1="-10" y1="-10" x2="-6" y2="-10" stroke="#1e293b" strokeWidth="1.8" />
          <line x1="6" y1="-10" x2="10" y2="-10" stroke="#1e293b" strokeWidth="1.8" />
        </>
      ) : (
        <>
          <circle cx="-8" cy="-10" r="1.8" fill="#1e293b" />
          <circle cx="8" cy="-10" r="1.8" fill="#1e293b" />
        </>
      )}
      <path d="M-7,-2 Q0,3 7,-2" fill="none" stroke="#14532d" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

function PineTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-6" y="18" width="12" height="24" fill="#78350f" />
      <polygon points="0,-42 -28,-4 28,-4" fill="#15803d" stroke="#14532d" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="0,-24 -32,14 32,14" fill="#16a34a" stroke="#14532d" strokeWidth="2" strokeLinejoin="round" />
    </g>
  );
}

function Firefly({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="-6" cy="2" r="11" fill="#fef08a" opacity="0.45" />
      <ellipse cx="-5" cy="2" rx="6" ry="4" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
      <ellipse cx="3" cy="1" rx="5" ry="3.5" fill="#334155" />
      <ellipse cx="1" cy="-5" rx="4" ry="2.2" fill="#e0f2fe" stroke="#64748b" strokeWidth="1" />
    </g>
  );
}

export const EXTRA_SCENES_P12: Record<string, () => ReactNode> = {
  // =========================================================================
  // BOOK 1: Big Dog, Little Frog
  // =========================================================================
  'p12-dog-cover': () => (
    <SceneBg sky="#e0f2fe" ground="#86efac">
      <Sun cx={340} cy={46} r={20} />
      <Cloud x={85} y={48} scale={0.9} />
      <DogFigure x={150} y={162} scale={1.1} />
      <FrogFigure x={290} y={184} scale={1} />
    </SceneBg>
  ),
  'p12-dog-1': () => (
    <SceneBg sky="#f0f9ff" ground="#86efac">
      <Sun cx={335} cy={48} r={20} />
      <Cloud x={95} y={52} scale={0.85} />
      {/* Brown log */}
      <rect x="115" y="172" width="170" height="28" rx="14" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
      <ellipse cx="285" cy="186" rx="8" ry="14" fill="#fde68a" stroke="#451a03" strokeWidth="2" />
      <DogFigure x={195} y={142} scale={1} />
    </SceneBg>
  ),
  'p12-dog-2': () => (
    <SceneBg sky="#e0f2fe" ground="#86efac">
      <Cloud x={110} y={45} />
      <DogFigure x={135} y={162} scale={1} />
      {/* Hop arc */}
      <path d="M235,186 Q275,130 310,175" fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5 5" />
      <FrogFigure x={312} y={176} scale={1} />
    </SceneBg>
  ),
  'p12-dog-3': () => (
    <SceneBg sky="#fefce8" ground="#bbf7d0">
      <Sun cx={60} cy={48} r={18} />
      {/* Tall tree */}
      <rect x="265" y="75" width="22" height="118" fill="#78350f" />
      <circle cx="276" cy="65" r="42" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
      {/* Tall giraffe */}
      <rect x="145" y="88" width="14" height="90" rx="6" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      <ellipse cx="135" cy="166" rx="28" ry="16" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      <rect x="115" y="176" width="8" height="22" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      <rect x="148" y="176" width="8" height="22" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      <ellipse cx="160" cy="82" rx="14" ry="9" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
      <circle cx="164" cy="80" r="2" fill="#1e293b" />
      {/* Short mouse */}
      <ellipse cx="235" cy="186" rx="12" ry="8" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
      <circle cx="226" cy="178" r="5" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      <circle cx="244" cy="184" r="2" fill="#1e293b" />
    </SceneBg>
  ),
  'p12-dog-4': () => (
    <SceneBg sky="#f0f9ff" ground="#fde68a">
      <Cloud x={290} y={48} />
      {/* Fast hare */}
      <g transform="translate(245, 165)">
        <line x1="-55" y1="0" x2="-30" y2="0" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="-65" y1="10" x2="-35" y2="10" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="0" cy="5" rx="26" ry="14" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
        <circle cx="22" cy="-6" r="11" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
        <ellipse cx="16" cy="-24" rx="4" ry="13" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
        <circle cx="26" cy="-8" r="2" fill="#1e293b" />
      </g>
      {/* Slow snail */}
      <g transform="translate(105, 182)">
        <path d="M-22,8 Q0,12 20,8 Q24,2 14,2 L-16,2 Z" fill="#fde047" stroke="#854d0e" strokeWidth="2" />
        <circle cx="-2" cy="-4" r="12" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
        <circle cx="-2" cy="-4" r="5" fill="none" stroke="#9a3412" strokeWidth="2" />
      </g>
    </SceneBg>
  ),
  'p12-dog-5': () => (
    <SceneBg sky="#e0f2fe" ground="#86efac">
      {/* Pond */}
      <ellipse cx="135" cy="212" rx="95" ry="26" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
      {/* Wet duck */}
      <g transform="translate(130, 184)">
        <ellipse cx="0" cy="8" rx="22" ry="12" fill="#fde047" stroke="#a16207" strokeWidth="2" />
        <circle cx="16" cy="-6" r="10" fill="#fde047" stroke="#a16207" strokeWidth="2" />
        <polygon points="25,-6 36,-3 25,0" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />
        <circle cx="19" cy="-8" r="2" fill="#1e293b" />
      </g>
      {/* Dry cat */}
      <g transform="translate(295, 174)">
        <ellipse cx="0" cy="8" rx="18" ry="14" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
        <circle cx="0" cy="-12" r="13" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
        <polygon points="-11,-20 -5,-32 0,-22" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
        <polygon points="0,-22 5,-32 11,-20" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
        <circle cx="-4" cy="-13" r="2" fill="#1e293b" />
        <circle cx="4" cy="-13" r="2" fill="#1e293b" />
      </g>
    </SceneBg>
  ),
  'p12-dog-6': () => (
    <SceneBg sky="#fef9c3" ground="#86efac">
      <Sun cx={330} cy={50} r={24} />
      <DogFigure x={165} y={170} scale={1} sleeping />
      <FrogFigure x={265} y={185} scale={0.95} sleeping />
      <text x="210" y="105" fontSize="16" fontWeight="bold" fill="#64748b">
        Zzz...
      </text>
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 2: Shapes All Around Me
  // =========================================================================
  'p12-shapes-cover': () => (
    <SceneBg sky="#eff6ff" ground="#dbeafe">
      <circle cx="95" cy="95" r="32" fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
      <rect x="165" y="63" width="64" height="64" rx="4" fill="#fb7185" stroke="#be123c" strokeWidth="3" />
      <polygon points="300,60 264,127 336,127" fill="#34d399" stroke="#047857" strokeWidth="3" strokeLinejoin="round" />
      <StarShape cx={115} cy={190} r={28} fill="#fbbf24" stroke="#b45309" />
      <ellipse cx="210" cy="192" rx="34" ry="22" fill="#a78bfa" stroke="#6d28d9" strokeWidth="3" />
      <rect x="275" y="168" width="76" height="46" rx="4" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="3" />
    </SceneBg>
  ),
  'p12-shapes-1': () => (
    <SceneBg sky="#e0f2fe" ground="#86efac">
      <Sun cx={310} cy={62} r={28} />
      {/* Bouncy ball */}
      <circle cx="145" cy="166" r="34" fill="#f43f5e" stroke="#9f1239" strokeWidth="3" />
      <path d="M120,145 Q145,166 170,145" fill="none" stroke="#ffe4e6" strokeWidth="3" />
      <text x="115" y="88" fontSize="18" fontWeight="bold" fill="#1e293b">
        Circle
      </text>
    </SceneBg>
  ),
  'p12-shapes-2': () => (
    <SceneBg sky="#fef3c7" ground="#fde68a">
      {/* Window */}
      <rect x="135" y="55" width="130" height="130" rx="6" fill="#bae6fd" stroke="#78350f" strokeWidth="6" />
      <line x1="200" y1="55" x2="200" y2="185" stroke="#78350f" strokeWidth="5" />
      <line x1="135" y1="120" x2="265" y2="120" stroke="#78350f" strokeWidth="5" />
      <text x="170" y="225" fontSize="18" fontWeight="bold" fill="#1e293b">
        Square
      </text>
    </SceneBg>
  ),
  'p12-shapes-3': () => (
    <SceneBg sky="#e0f2fe" ground="#38bdf8" groundY={185}>
      {/* Sailboat */}
      <polygon points="105,185 215,185 195,212 125,212" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
      <line x1="158" y1="70" x2="158" y2="185" stroke="#451a03" strokeWidth="4" />
      <polygon points="160,72 160,175 218,175" fill="#ffffff" stroke="#e11d48" strokeWidth="3" strokeLinejoin="round" />
      {/* Slice of pie */}
      <polygon points="295,110 265,172 325,172" fill="#fbbf24" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
      <text x="262" y="228" fontSize="17" fontWeight="bold" fill="#0f172a">
        Triangle
      </text>
    </SceneBg>
  ),
  'p12-shapes-4': () => (
    <SceneBg sky="#1e1b4b" ground="#312e81">
      <StarShape cx={200} cy={112} r={46} fill="#fde047" stroke="#eab308" />
      <StarShape cx={95} cy={70} r={14} fill="#fef08a" stroke="#eab308" />
      <StarShape cx={310} cy={78} r={16} fill="#fef08a" stroke="#eab308" />
      <text x="180" y="222" fontSize="18" fontWeight="bold" fill="#fef08a">
        Star
      </text>
    </SceneBg>
  ),
  'p12-shapes-5': () => (
    <SceneBg sky="#f0fdf4" ground="#bbf7d0">
      {/* Nest */}
      <ellipse cx="200" cy="175" rx="85" ry="28" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
      <ellipse cx="200" cy="168" rx="68" ry="16" fill="#b45309" />
      {/* Oval egg */}
      <ellipse cx="200" cy="145" rx="26" ry="36" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
      <circle cx="192" cy="135" r="3" fill="#0284c7" />
      <circle cx="208" cy="152" r="2.5" fill="#0284c7" />
      <text x="182" y="232" fontSize="18" fontWeight="bold" fill="#1e293b">
        Oval
      </text>
    </SceneBg>
  ),
  'p12-shapes-6': () => (
    <SceneBg sky="#fdf2f8" ground="#fbcfe8">
      {/* Door */}
      <rect x="95" y="52" width="84" height="145" rx="4" fill="#fb7185" stroke="#881337" strokeWidth="3" />
      <circle cx="164" cy="128" r="5" fill="#fde047" stroke="#881337" strokeWidth="2" />
      {/* Book */}
      <rect x="228" y="88" width="96" height="110" rx="5" fill="#60a5fa" stroke="#1e3a8a" strokeWidth="3" />
      <rect x="242" y="108" width="68" height="28" rx="3" fill="#ffffff" />
      <text x="155" y="232" fontSize="18" fontWeight="bold" fill="#1e293b">
        Rectangle
      </text>
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 3: Goodnight, Sleepy Moon
  // =========================================================================
  'p12-moon-cover': () => (
    <SceneBg sky="#1e1b4b" ground="#312e81">
      <CrescentMoon cx={200} cy={100} r={42} />
      <StarShape cx={90} cy={68} r={12} />
      <StarShape cx={310} cy={72} r={14} />
      <StarShape cx={130} cy={148} r={9} />
      <StarShape cx={280} cy={145} r={10} />
      <rect x="145" y="175" width="110" height="55" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="2" />
      <polygon points="135,175 200,138 265,175" fill="#6d28d9" stroke="#c4b5fd" strokeWidth="2" />
    </SceneBg>
  ),
  'p12-moon-1': () => (
    <SceneBg sky="#fed7aa" ground="#4ade80">
      {/* Setting sun */}
      <circle cx="200" cy="188" r="42" fill="#fb923c" stroke="#c2410c" strokeWidth="3" />
      <path d="M0,190 Q100,155 200,190 Q300,155 400,190 L400,260 L0,260 Z" fill="#16a34a" />
      <Cloud x={95} y={62} />
      <Cloud x={305} y={76} scale={0.8} />
    </SceneBg>
  ),
  'p12-moon-2': () => (
    <SceneBg sky="#e0f2fe" ground="#cbd5e1">
      {/* Bathtub */}
      <path d="M95,140 L305,140 L285,202 Q200,214 115,202 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
      {/* Bubbles */}
      <circle cx="145" cy="126" r="14" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      <circle cx="180" cy="116" r="18" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      <circle cx="220" cy="124" r="15" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      <circle cx="254" cy="130" r="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      <circle cx="165" cy="84" r="10" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="235" cy="78" r="8" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
    </SceneBg>
  ),
  'p12-moon-3': () => (
    <SceneBg sky="#f3e8ff" ground="#ddd6fe">
      {/* Pajama shirt */}
      <rect x="148" y="65" width="104" height="82" rx="10" fill="#8b5cf6" stroke="#4c1d95" strokeWidth="3" />
      <rect x="114" y="65" width="38" height="32" rx="6" fill="#8b5cf6" stroke="#4c1d95" strokeWidth="3" />
      <rect x="248" y="65" width="38" height="32" rx="6" fill="#8b5cf6" stroke="#4c1d95" strokeWidth="3" />
      <StarShape cx={200} cy={106} r={16} fill="#fde047" stroke="#ca8a04" />
      {/* Slippers */}
      <ellipse cx="155" cy="205" rx="26" ry="14" fill="#f472b6" stroke="#9d174d" strokeWidth="2.5" />
      <ellipse cx="245" cy="205" rx="26" ry="14" fill="#f472b6" stroke="#9d174d" strokeWidth="2.5" />
    </SceneBg>
  ),
  'p12-moon-4': () => (
    <SceneBg sky="#ecfeff" ground="#cffafe">
      {/* Toothbrush */}
      <rect x="95" y="135" width="210" height="18" rx="9" fill="#06b6d4" stroke="#155e75" strokeWidth="2.5" />
      <rect x="235" y="110" width="58" height="25" rx="4" fill="#ffffff" stroke="#155e75" strokeWidth="2" />
      <line x1="250" y1="110" x2="250" y2="135" stroke="#94a3b8" strokeWidth="2" />
      <line x1="265" y1="110" x2="265" y2="135" stroke="#94a3b8" strokeWidth="2" />
      <line x1="280" y1="110" x2="280" y2="135" stroke="#94a3b8" strokeWidth="2" />
      <StarShape cx={140} cy={88} r={12} fill="#fde047" stroke="#ca8a04" />
      <StarShape cx={265} cy={78} r={10} fill="#fde047" stroke="#ca8a04" />
    </SceneBg>
  ),
  'p12-moon-5': () => (
    <SceneBg sky="#ede9fe" ground="#c4b5fd">
      {/* Open book */}
      <rect x="110" y="110" width="180" height="95" rx="8" fill="#ffffff" stroke="#4c1d95" strokeWidth="3" />
      <line x1="200" y1="110" x2="200" y2="205" stroke="#4c1d95" strokeWidth="3" />
      <line x1="128" y1="138" x2="182" y2="138" stroke="#94a3b8" strokeWidth="3" />
      <line x1="128" y1="158" x2="182" y2="158" stroke="#94a3b8" strokeWidth="3" />
      <line x1="218" y1="138" x2="272" y2="138" stroke="#94a3b8" strokeWidth="3" />
      {/* Teddy head peeking */}
      <circle cx="200" cy="82" r="24" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
      <circle cx="178" cy="64" r="9" fill="#d97706" stroke="#78350f" strokeWidth="2" />
      <circle cx="222" cy="64" r="9" fill="#d97706" stroke="#78350f" strokeWidth="2" />
      <circle cx="192" cy="80" r="2.5" fill="#1e293b" />
      <circle cx="208" cy="80" r="2.5" fill="#1e293b" />
    </SceneBg>
  ),
  'p12-moon-6': () => (
    <SceneBg sky="#0f172a" ground="#1e293b">
      <CrescentMoon cx={200} cy={95} r={38} />
      <StarShape cx={80} cy={55} r={10} />
      <StarShape cx={135} cy={135} r={8} />
      <StarShape cx={280} cy={62} r={12} />
      <StarShape cx={325} cy={130} r={9} />
      <text x="148" y="222" fontSize="18" fontWeight="bold" fill="#fef08a">
        Goodnight!
      </text>
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 4: Ben's Red Sled
  // =========================================================================
  'p12-sled-cover': () => (
    <SceneBg sky="#e0f2fe" ground="#ffffff">
      <PineTree x={70} y={150} scale={0.9} />
      <PineTree x={330} y={150} scale={0.9} />
      {/* Red sled */}
      <rect x="130" y="165" width="140" height="14" rx="5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
      <path d="M120,192 L275,192 Q292,192 292,175" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1="155" y1="179" x2="155" y2="192" stroke="#475569" strokeWidth="4" />
      <line x1="245" y1="179" x2="245" y2="192" stroke="#475569" strokeWidth="4" />
    </SceneBg>
  ),
  'p12-sled-1': () => (
    <SceneBg sky="#f1f5f9" ground="#ffffff">
      {/* Shed */}
      <rect x="75" y="105" width="110" height="90" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
      <polygon points="65,105 130,68 195,105" fill="#94a3b8" stroke="#334155" strokeWidth="2.5" />
      <rect x="110" y="135" width="40" height="60" fill="#78350f" />
      {/* Sled outside */}
      <rect x="225" y="172" width="105" height="12" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
      <line x1="220" y1="192" x2="335" y2="192" stroke="#475569" strokeWidth="3.5" />
    </SceneBg>
  ),
  'p12-sled-2': () => (
    <SceneBg sky="#e0f2fe" ground="#ffffff">
      <Cloud x={100} y={48} />
      {/* Little hen Jen */}
      <g transform="translate(200, 165)">
        <ellipse cx="0" cy="6" rx="26" ry="18" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
        <circle cx="20" cy="-12" r="12" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
        <polygon points="31,-13 42,-10 31,-7" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
        <path d="M16,-24 Q20,-32 24,-24" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />
        <rect x="10" y="-2" width="20" height="7" rx="3" fill="#dc2626" />
        <circle cx="24" cy="-14" r="2" fill="#1e293b" />
      </g>
    </SceneBg>
  ),
  'p12-sled-3': () => (
    <SceneBg sky="#e0f2fe" ground="#ffffff">
      {/* Snowy hill */}
      <path d="M0,210 L400,85 L400,260 L0,260 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
      <PineTree x={75} y={145} scale={0.8} />
      {/* Ben walking up */}
      <circle cx="215" cy="112" r="14" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
      <path d="M201,106 Q215,92 229,106 Z" fill="#dc2626" />
      <rect x="203" y="126" width="24" height="32" rx="6" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
    </SceneBg>
  ),
  'p12-sled-4': () => (
    <SceneBg sky="#bae6fd" ground="#ffffff">
      <Sun cx={335} cy={48} r={20} />
      <path d="M0,165 Q180,100 400,195 L400,260 L0,260 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
      {/* Sled at crest */}
      <rect x="145" y="128" width="100" height="12" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
      <line x1="140" y1="146" x2="250" y2="146" stroke="#475569" strokeWidth="3" />
      <circle cx="195" cy="108" r="12" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
    </SceneBg>
  ),
  'p12-sled-5': () => (
    <SceneBg sky="#e0f2fe" ground="#ffffff">
      <path d="M0,85 L400,215 L400,260 L0,260 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
      <g transform="translate(215, 142) rotate(18)">
        <rect x="-52" y="0" width="104" height="12" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
        <line x1="-58" y1="18" x2="54" y2="18" stroke="#475569" strokeWidth="3" />
        <line x1="-90" y1="4" x2="-65" y2="4" stroke="#64748b" strokeWidth="2.5" />
        <line x1="-98" y1="14" x2="-70" y2="14" stroke="#64748b" strokeWidth="2.5" />
      </g>
    </SceneBg>
  ),
  'p12-sled-6': () => (
    <SceneBg sky="#f0f9ff" ground="#ffffff">
      {/* Soft snow drift */}
      <ellipse cx="200" cy="192" rx="115" ry="32" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <rect x="155" y="162" width="90" height="12" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
      <circle cx="188" cy="146" r="12" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
      <ellipse cx="222" cy="152" rx="14" ry="10" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
    </SceneBg>
  ),
  'p12-sled-7': () => (
    <SceneBg sky="#fef3c7" ground="#fde68a">
      {/* Warm stove */}
      <rect x="85" y="95" width="76" height="98" rx="6" fill="#334155" stroke="#0f172a" strokeWidth="3" />
      <rect x="103" y="122" width="40" height="36" rx="4" fill="#fb923c" />
      {/* Jam & bread */}
      <rect x="220" y="135" width="42" height="52" rx="6" fill="#e11d48" stroke="#881337" strokeWidth="2.5" />
      <rect x="282" y="150" width="52" height="38" rx="8" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5" />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 5: Ten Little Fireflies
  // =========================================================================
  'p12-fireflies-cover': () => (
    <SceneBg sky="#1e293b" ground="#14532d">
      <CrescentMoon cx={330} cy={52} r={20} />
      <Firefly x={110} y={110} />
      <Firefly x={175} y={85} />
      <Firefly x={245} y={125} />
      <Firefly x={295} y={95} />
      <Firefly x={150} y={155} />
    </SceneBg>
  ),
  'p12-fireflies-1': () => (
    <SceneBg sky="#1e293b" ground="#15803d">
      <Firefly x={155} y={115} />
      <Firefly x={245} y={125} />
      <text x="188" y="232" fontSize="22" fontWeight="bold" fill="#fef08a">
        2
      </text>
    </SceneBg>
  ),
  'p12-fireflies-2': () => (
    <SceneBg sky="#1e293b" ground="#15803d">
      <Firefly x={115} y={95} />
      <Firefly x={165} y={125} />
      <Firefly x={245} y={95} />
      <Firefly x={295} y={125} />
      <text x="155" y="232" fontSize="20" fontWeight="bold" fill="#fef08a">
        2 + 2 = 4
      </text>
    </SceneBg>
  ),
  'p12-fireflies-3': () => (
    <SceneBg sky="#1e293b" ground="#15803d">
      <Firefly x={95} y={90} />
      <Firefly x={145} y={125} />
      <Firefly x={200} y={88} />
      <Firefly x={250} y={128} />
      <Firefly x={300} y={92} />
      <Firefly x={335} y={135} />
      <text x="155" y="232" fontSize="20" fontWeight="bold" fill="#fef08a">
        4 + 2 = 6
      </text>
    </SceneBg>
  ),
  'p12-fireflies-4': () => (
    <SceneBg sky="#1e293b" ground="#15803d">
      <Firefly x={75} y={85} />
      <Firefly x={120} y={130} />
      <Firefly x={165} y={90} />
      <Firefly x={210} y={135} />
      <Firefly x={255} y={85} />
      <Firefly x={295} y={125} />
      <Firefly x={330} y={88} />
      <Firefly x={355} y={140} />
      <text x="155" y="232" fontSize="20" fontWeight="bold" fill="#fef08a">
        6 + 2 = 8
      </text>
    </SceneBg>
  ),
  'p12-fireflies-5': () => (
    <SceneBg sky="#1e293b" ground="#15803d">
      <Firefly x={65} y={80} />
      <Firefly x={100} y={130} />
      <Firefly x={135} y={85} />
      <Firefly x={175} y={135} />
      <Firefly x={210} y={80} />
      <Firefly x={245} y={130} />
      <Firefly x={280} y={85} />
      <Firefly x={315} y={135} />
      <Firefly x={345} y={80} />
      <Firefly x={365} y={125} />
      <text x="148" y="232" fontSize="20" fontWeight="bold" fill="#fef08a">
        8 + 2 = 10
      </text>
    </SceneBg>
  ),
  'p12-fireflies-6': () => (
    <SceneBg sky="#0f172a" ground="#14532d">
      <text x="68" y="105" fontSize="26" fontWeight="bold" fill="#fde047">
        2   4   6   8   10
      </text>
      <Firefly x={80} y={145} />
      <Firefly x={140} y={145} />
      <Firefly x={200} y={145} />
      <Firefly x={260} y={145} />
      <Firefly x={320} y={145} />
    </SceneBg>
  ),
  'p12-fireflies-7': () => (
    <SceneBg sky="#0f172a" ground="#14532d">
      <CrescentMoon cx={200} cy={64} r={24} />
      <Firefly x={95} y={135} />
      <Firefly x={145} y={115} />
      <Firefly x={200} y={145} />
      <Firefly x={255} y={115} />
      <Firefly x={305} y={135} />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 6: Where Do Animals Sleep?
  // =========================================================================
  'p12-sleep-cover': () => (
    <SceneBg sky="#fef3c7" ground="#86efac">
      <PineTree x={95} y={145} scale={1} />
      <PineTree x={305} y={145} scale={1} />
      <Sun cx={200} cy={52} r={22} />
      <ellipse cx="200" cy="186" rx="48" ry="18" fill="#92400e" stroke="#451a03" strokeWidth="2" />
    </SceneBg>
  ),
  'p12-sleep-1': () => (
    <SceneBg sky="#fed7aa" ground="#4ade80">
      <Sun cx={310} cy={145} r={26} />
      <PineTree x={95} y={150} scale={1.1} />
      <PineTree x={185} y={155} scale={0.9} />
    </SceneBg>
  ),
  'p12-sleep-2': () => (
    <SceneBg sky="#e0f2fe" ground="#86efac">
      {/* Tree branch & nest */}
      <rect x="40" y="135" width="240" height="18" rx="8" fill="#78350f" />
      <ellipse cx="190" cy="128" rx="52" ry="20" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
      {/* Robin */}
      <ellipse cx="190" cy="112" rx="20" ry="14" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
      <circle cx="208" cy="100" r="10" fill="#78350f" />
      <polygon points="217,100 227,103 217,106" fill="#facc15" />
    </SceneBg>
  ),
  'p12-sleep-3': () => (
    <SceneBg sky="#ecfeff" ground="#78350f" groundY={135}>
      <rect x="0" y="128" width="400" height="16" fill="#22c55e" />
      {/* Burrow */}
      <ellipse cx="200" cy="195" rx="68" ry="42" fill="#451a03" stroke="#292524" strokeWidth="3" />
      {/* Rabbit */}
      <ellipse cx="200" cy="202" rx="24" ry="16" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
      <circle cx="218" cy="192" r="11" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
      <ellipse cx="212" cy="174" rx="4" ry="12" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
    </SceneBg>
  ),
  'p12-sleep-4': () => (
    <SceneBg sky="#f0fdf4" ground="#4ade80">
      {/* Tree roots & den */}
      <path d="M90,195 Q200,95 310,195 Z" fill="#78350f" stroke="#451a03" strokeWidth="3" />
      <ellipse cx="200" cy="182" rx="46" ry="28" fill="#1e293b" />
      {/* Fox */}
      <ellipse cx="200" cy="186" rx="24" ry="14" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
      <circle cx="220" cy="176" r="10" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
      <polygon points="212,168 216,156 222,168" fill="#ea580c" />
    </SceneBg>
  ),
  'p12-sleep-5': () => (
    <SceneBg sky="#fefce8" ground="#86efac">
      {/* Branch */}
      <rect x="60" y="65" width="280" height="14" rx="6" fill="#78350f" />
      {/* Beehive */}
      <ellipse cx="200" cy="135" rx="48" ry="56" fill="#facc15" stroke="#a16207" strokeWidth="3" />
      <line x1="158" y1="115" x2="242" y2="115" stroke="#a16207" strokeWidth="2.5" />
      <line x1="153" y1="138" x2="247" y2="138" stroke="#a16207" strokeWidth="2.5" />
      <line x1="162" y1="160" x2="238" y2="160" stroke="#a16207" strokeWidth="2.5" />
      <circle cx="200" cy="148" r="10" fill="#451a03" />
    </SceneBg>
  ),
  'p12-sleep-6': () => (
    <SceneBg sky="#334155" ground="#1e293b">
      {/* Cave arch */}
      <path d="M55,210 Q200,30 345,210 Z" fill="#0f172a" stroke="#475569" strokeWidth="4" />
      {/* Hanging bats */}
      <g transform="translate(155, 118)">
        <ellipse cx="0" cy="14" rx="10" ry="16" fill="#475569" stroke="#1e293b" strokeWidth="2" />
        <line x1="0" y1="-8" x2="0" y2="0" stroke="#94a3b8" strokeWidth="2" />
      </g>
      <g transform="translate(240, 118)">
        <ellipse cx="0" cy="14" rx="10" ry="16" fill="#475569" stroke="#1e293b" strokeWidth="2" />
        <line x1="0" y1="-8" x2="0" y2="0" stroke="#94a3b8" strokeWidth="2" />
      </g>
    </SceneBg>
  ),
  'p12-sleep-7': () => (
    <SceneBg sky="#e0f2fe" ground="#86efac">
      <Sun cx={335} cy={48} r={20} />
      <PineTree x={85} y={145} scale={0.95} />
      {/* Cozy house */}
      <rect x="165" y="125" width="95" height="68" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
      <polygon points="155,125 212,86 270,125" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
      <rect x="200" y="152" width="24" height="41" fill="#78350f" />
    </SceneBg>
  ),
};
