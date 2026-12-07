import type { ReactNode } from 'react';
import { EXTRA_SCENES_P12 } from './illustrations/extraPhase12';
import { EXTRA_SCENES_P34 } from './illustrations/extraPhase34';
import { EXTRA_SCENES_P5 } from './illustrations/extraPhase5';

interface BookIllustrationProps {
  illustrationKey: string;
  className?: string;
}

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

function Sun({ cx = 335, cy = 52, r = 24 }: { cx?: number; cy?: number; r?: number }) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g>
      {rays.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = cx + Math.cos(rad) * (r + 5);
        const y1 = cy + Math.sin(rad) * (r + 5);
        const x2 = cx + Math.cos(rad) * (r + 13);
        const y2 = cy + Math.sin(rad) * (r + 13);
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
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

function Cloud({ x = 80, y = 52, scale = 1, fill = '#ffffff' }: { x?: number; y?: number; scale?: number; fill?: string }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-38,10 C-48,10 -54,2 -50,-7 C-46,-15 -35,-17 -28,-12 C-24,-24 -8,-28 4,-20 C14,-28 32,-22 34,-8 C44,-6 49,4 42,12 C38,16 30,16 24,16 L-30,16 C-34,16 -36,13 -38,10 Z"
        fill={fill}
        stroke="#64748b"
        strokeWidth="2"
      />
    </g>
  );
}

function CatFigure({
  x = 200,
  y = 155,
  hat = false,
  sleeping = false,
}: {
  x?: number;
  y?: number;
  hat?: boolean;
  sleeping?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Tail */}
      <path
        d="M28,28 C58,28 62,-4 46,-10"
        fill="none"
        stroke="#ea580c"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Body */}
      <ellipse cx="0" cy="18" rx="34" ry="30" fill="#fb923c" stroke="#9a3412" strokeWidth="2.5" />
      <ellipse cx="0" cy="22" rx="18" ry="18" fill="#fed7aa" />
      {/* Ears */}
      <polygon points="-24,-28 -14,-52 -4,-30" fill="#fb923c" stroke="#9a3412" strokeWidth="2.5" />
      <polygon points="24,-28 14,-52 4,-30" fill="#fb923c" stroke="#9a3412" strokeWidth="2.5" />
      {/* Head */}
      <circle cx="0" cy="-16" r="24" fill="#fb923c" stroke="#9a3412" strokeWidth="2.5" />
      {/* Eyes */}
      {sleeping ? (
        <>
          <path d="M-12,-18 Q-8,-14 -4,-18" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M4,-18 Q8,-14 12,-18" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="-9" cy="-19" r="3.5" fill="#1e293b" />
          <circle cx="9" cy="-19" r="3.5" fill="#1e293b" />
          <circle cx="-8" cy="-20" r="1.2" fill="#ffffff" />
          <circle cx="10" cy="-20" r="1.2" fill="#ffffff" />
        </>
      )}
      {/* Nose & Whiskers */}
      <polygon points="-4,-11 4,-11 0,-6" fill="#e11d48" />
      <line x1="-14" y1="-10" x2="-30" y2="-13" stroke="#7c2d12" strokeWidth="1.5" />
      <line x1="-14" y1="-6" x2="-30" y2="-6" stroke="#7c2d12" strokeWidth="1.5" />
      <line x1="14" y1="-10" x2="30" y2="-13" stroke="#7c2d12" strokeWidth="1.5" />
      <line x1="14" y1="-6" x2="30" y2="-6" stroke="#7c2d12" strokeWidth="1.5" />
      {/* Red Hat */}
      {hat && (
        <g transform="translate(0, -34)">
          <ellipse cx="0" cy="0" rx="30" ry="6" fill="#e11d48" stroke="#881337" strokeWidth="2" />
          <path d="M-18,0 L-12,-24 L12,-24 L18,0 Z" fill="#e11d48" stroke="#881337" strokeWidth="2" />
          <rect x="-15" y="-7" width="30" height="5" fill="#fde047" />
        </g>
      )}
    </g>
  );
}

function BearFigure({ x = 140, y = 162, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx="-18" cy="-38" r="10" fill="#92400e" stroke="#451a03" strokeWidth="2" />
      <circle cx="18" cy="-38" r="10" fill="#92400e" stroke="#451a03" strokeWidth="2" />
      <ellipse cx="0" cy="14" rx="28" ry="30" fill="#b45309" stroke="#451a03" strokeWidth="2.5" />
      <ellipse cx="0" cy="18" rx="16" ry="18" fill="#fde68a" />
      <circle cx="0" cy="-18" r="22" fill="#b45309" stroke="#451a03" strokeWidth="2.5" />
      <ellipse cx="0" cy="-12" rx="10" ry="8" fill="#fde68a" />
      <circle cx="-8" cy="-22" r="3" fill="#1e293b" />
      <circle cx="8" cy="-22" r="3" fill="#1e293b" />
      <ellipse cx="0" cy="-14" rx="4" ry="3" fill="#1e293b" />
      <path d="M-4,-8 Q0,-4 4,-8" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function PenguinFigure({
  x = 200,
  y = 160,
  scale = 1,
  flippersUp = false,
}: {
  x?: number;
  y?: number;
  scale?: number;
  flippersUp?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Feet */}
      <ellipse cx="-10" cy="34" rx="10" ry="5" fill="#f97316" stroke="#9a3412" strokeWidth="1.5" />
      <ellipse cx="10" cy="34" rx="10" ry="5" fill="#f97316" stroke="#9a3412" strokeWidth="1.5" />
      {/* Flippers */}
      <ellipse
        cx="-26"
        cy={flippersUp ? -6 : 6}
        rx="8"
        ry="18"
        transform={flippersUp ? 'rotate(-35 -26 -6)' : 'rotate(20 -26 6)'}
        fill="#1e293b"
      />
      <ellipse
        cx="26"
        cy={flippersUp ? -6 : 6}
        rx="8"
        ry="18"
        transform={flippersUp ? 'rotate(35 26 -6)' : 'rotate(-20 26 6)'}
        fill="#1e293b"
      />
      {/* Body */}
      <ellipse cx="0" cy="4" rx="24" ry="30" fill="#1e293b" />
      <ellipse cx="0" cy="8" rx="16" ry="23" fill="#ffffff" />
      {/* Head */}
      <circle cx="0" cy="-26" r="18" fill="#1e293b" />
      <circle cx="-6" cy="-28" r="5" fill="#ffffff" />
      <circle cx="6" cy="-28" r="5" fill="#ffffff" />
      <circle cx="-5" cy="-28" r="2.2" fill="#0f172a" />
      <circle cx="7" cy="-28" r="2.2" fill="#0f172a" />
      <polygon points="-5,-22 5,-22 0,-15" fill="#f97316" stroke="#9a3412" strokeWidth="1.2" />
    </g>
  );
}

function Flower({
  x,
  y,
  petalColor = '#f43f5e',
  height = 55,
}: {
  x: number;
  y: number;
  petalColor?: string;
  height?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <line x1="0" y1="0" x2="0" y2={height} stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="-10" cy={height * 0.55} rx="10" ry="5" transform={`rotate(-25 -10 ${height * 0.55})`} fill="#22c55e" />
      <ellipse cx="10" cy={height * 0.45} rx="10" ry="5" transform={`rotate(25 10 ${height * 0.45})`} fill="#22c55e" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={deg}
            cx={Math.cos(rad) * 13}
            cy={Math.sin(rad) * 13}
            r="9"
            fill={petalColor}
            stroke="#1e293b"
            strokeWidth="1.5"
          />
        );
      })}
      <circle cx="0" cy="0" r="8" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
    </g>
  );
}

function Bee({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="-4" cy="-10" rx="8" ry="5" fill="#e0f2fe" stroke="#64748b" strokeWidth="1.5" />
      <ellipse cx="5" cy="-10" rx="7" ry="5" fill="#e0f2fe" stroke="#64748b" strokeWidth="1.5" />
      <ellipse cx="0" cy="0" rx="13" ry="9" fill="#facc15" stroke="#1e293b" strokeWidth="2" />
      <line x1="-4" y1="-8" x2="-4" y2="8" stroke="#1e293b" strokeWidth="3" />
      <line x1="3" y1="-8" x2="3" y2="8" stroke="#1e293b" strokeWidth="3" />
      <circle cx="10" cy="-2" r="2" fill="#1e293b" />
    </g>
  );
}

function Gear({ cx, cy, r, fill = '#d97706' }: { cx: number; cy: number; r: number; fill?: string }) {
  const teeth = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g>
      {teeth.map((deg) => (
        <rect
          key={deg}
          x={cx - 4}
          y={cy - r - 6}
          width="8"
          height="12"
          rx="2"
          fill={fill}
          stroke="#78350f"
          strokeWidth="1.5"
          transform={`rotate(${deg} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke="#78350f" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r * 0.38} fill="#fef3c7" stroke="#78350f" strokeWidth="1.5" />
    </g>
  );
}

function Tree({ x, y, trunkH = 45, canopyR = 30, fill = '#16a34a' }: { x: number; y: number; trunkH?: number; canopyR?: number; fill?: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-7" y="0" width="14" height={trunkH} fill="#78350f" rx="2" />
      <circle cx="0" cy={-canopyR * 0.4} r={canopyR} fill={fill} stroke="#14532d" strokeWidth="2" />
    </g>
  );
}

function Fish({ x, y, color = '#38bdf8', scale = 1 }: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <polygon points="-22,0 -34,-10 -34,10" fill={color} stroke="#0f172a" strokeWidth="1.5" />
      <ellipse cx="0" cy="0" rx="22" ry="12" fill={color} stroke="#0f172a" strokeWidth="1.5" />
      <circle cx="11" cy="-3" r="2.5" fill="#0f172a" />
    </g>
  );
}

function NumberBadge({ x, y, n }: { x: number; y: number; n: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r="20" fill="#fef08a" stroke="#d97706" strokeWidth="2.5" />
      <text
        x="0"
        y="7"
        textAnchor="middle"
        fontSize="22"
        fontWeight="800"
        fill="#92400e"
        fontFamily="system-ui, sans-serif"
      >
        {n}
      </text>
    </g>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  // =========================================================================
  // BOOK 1: Red Hat, Big Cat
  // =========================================================================
  'red-hat-cat-cover': () => (
    <SceneBg sky="#fff1f2" ground="#bbf7d0">
      <Sun cx={62} cy={54} r={22} />
      <Cloud x={310} y={55} scale={0.9} />
      <CatFigure x={200} y={162} hat />
    </SceneBg>
  ),
  'red-hat-cat-1': () => (
    <SceneBg sky="#fef2f2" ground="#dcfce7">
      <CatFigure x={200} y={162} hat />
    </SceneBg>
  ),
  'red-hat-cat-2': () => (
    <SceneBg sky="#eff6ff" ground="#dcfce7">
      {/* Small Fox */}
      <g transform="translate(150, 165)">
        <ellipse cx="0" cy="18" rx="26" ry="22" fill="#f97316" stroke="#7c2d12" strokeWidth="2" />
        <polygon points="-18,-20 -12,-42 -2,-22" fill="#f97316" stroke="#7c2d12" strokeWidth="2" />
        <polygon points="18,-20 12,-42 2,-22" fill="#f97316" stroke="#7c2d12" strokeWidth="2" />
        <circle cx="0" cy="-10" r="20" fill="#f97316" stroke="#7c2d12" strokeWidth="2" />
        <polygon points="-10,-6 10,-6 0,8" fill="#ffffff" />
        <circle cx="-6" cy="-14" r="2.5" fill="#1e293b" />
        <circle cx="6" cy="-14" r="2.5" fill="#1e293b" />
        <circle cx="0" cy="6" r="3" fill="#1e293b" />
      </g>
      {/* Blue Shoe */}
      <g transform="translate(265, 175)">
        <path d="M-24,14 L28,14 C34,14 34,4 24,2 L6,-4 L0,-20 L-22,-20 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2.5" />
        <rect x="-24" y="14" width="58" height="7" rx="3" fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
      </g>
    </SceneBg>
  ),
  'red-hat-cat-3': () => (
    <SceneBg sky="#f0fdf4" ground="#bae6fd">
      {/* Brown Log */}
      <rect x="95" y="165" width="210" height="34" rx="16" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
      <ellipse cx="300" cy="182" rx="10" ry="17" fill="#d97706" stroke="#451a03" strokeWidth="2" />
      {/* Green Frog */}
      <g transform="translate(200, 145)">
        <ellipse cx="0" cy="10" rx="26" ry="18" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" />
        <circle cx="-11" cy="-8" r="8" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
        <circle cx="11" cy="-8" r="8" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
        <circle cx="-11" cy="-9" r="3.5" fill="#0f172a" />
        <circle cx="11" cy="-9" r="3.5" fill="#0f172a" />
        <path d="M-12,8 Q0,16 12,8" fill="none" stroke="#14532d" strokeWidth="2" strokeLinecap="round" />
      </g>
    </SceneBg>
  ),
  'red-hat-cat-4': () => (
    <SceneBg sky="#fdf2f8" ground="#e2e8f0">
      {/* Pink Truck */}
      <g transform="translate(200, 160)">
        <rect x="-85" y="-25" width="105" height="52" rx="6" fill="#ec4899" stroke="#831843" strokeWidth="2.5" />
        <path d="M20,-15 L65,-15 L80,5 L80,27 L20,27 Z" fill="#f472b6" stroke="#831843" strokeWidth="2.5" />
        <polygon points="28,-9 58,-9 69,5 28,5" fill="#e0f2fe" stroke="#831843" strokeWidth="1.5" />
        <circle cx="-48" cy="30" r="16" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
        <circle cx="-48" cy="30" r="7" fill="#cbd5e1" />
        <circle cx="48" cy="30" r="16" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
        <circle cx="48" cy="30" r="7" fill="#cbd5e1" />
      </g>
      {/* Yellow Duck */}
      <g transform="translate(155, 118)">
        <ellipse cx="0" cy="8" rx="18" ry="13" fill="#facc15" stroke="#854d0e" strokeWidth="2" />
        <circle cx="10" cy="-6" r="11" fill="#facc15" stroke="#854d0e" strokeWidth="2" />
        <polygon points="20,-8 31,-5 20,-1" fill="#f97316" stroke="#9a3412" strokeWidth="1.5" />
        <circle cx="13" cy="-8" r="2" fill="#0f172a" />
      </g>
    </SceneBg>
  ),
  'red-hat-cat-5': () => (
    <SceneBg sky="#faf5ff" ground="#fef3c7">
      {/* Warm Rug */}
      <ellipse cx="200" cy="185" rx="125" ry="34" fill="#f59e0b" stroke="#92400e" strokeWidth="3" />
      <ellipse cx="200" cy="185" rx="95" ry="22" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
      {/* Purple Bug */}
      <g transform="translate(200, 165)">
        <ellipse cx="0" cy="8" rx="28" ry="18" fill="#9333ea" stroke="#4c1d95" strokeWidth="2.5" />
        <circle cx="24" cy="4" r="12" fill="#7e22ce" stroke="#4c1d95" strokeWidth="2" />
        <circle cx="28" cy="1" r="2.5" fill="#ffffff" />
        <circle cx="29" cy="1" r="1" fill="#0f172a" />
        <circle cx="-8" cy="4" r="4" fill="#d8b4fe" />
        <circle cx="6" cy="10" r="4" fill="#d8b4fe" />
      </g>
    </SceneBg>
  ),
  'red-hat-cat-6': () => (
    <SceneBg sky="#eef2ff" ground="#fde68a">
      {/* Crescent Moon */}
      <path d="M320,36 A22,22 0 1,0 345,68 A17,17 0 1,1 320,36 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
      <CatFigure x={200} y={162} hat sleeping />
      <text x="255" y="108" fontSize="20" fontWeight="700" fill="#6366f1">Zzz...</text>
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 2: Count With Little Bear
  // =========================================================================
  'little-bear-cover': () => (
    <SceneBg sky="#fefce8" ground="#bbf7d0">
      <Sun cx={335} cy={52} r={22} />
      <Tree x={65} y={145} fill="#22c55e" />
      <Tree x={340} y={148} fill="#16a34a" />
      <BearFigure x={200} y={164} />
      <NumberBadge x={85} y={62} n="1" />
      <NumberBadge x={140} y={48} n="2" />
      <NumberBadge x={200} y={42} n="3" />
      <NumberBadge x={260} y={48} n="4" />
      <NumberBadge x={315} y={62} n="5" />
    </SceneBg>
  ),
  'little-bear-1': () => (
    <SceneBg sky="#f0f9ff" ground="#bbf7d0">
      <Tree x={275} y={135} trunkH={60} canopyR={48} fill="#15803d" />
      {/* 1 Red Owl */}
      <g transform="translate(275, 102)">
        <ellipse cx="0" cy="0" rx="16" ry="20" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
        <circle cx="-6" cy="-6" r="5" fill="#ffffff" />
        <circle cx="6" cy="-6" r="5" fill="#ffffff" />
        <circle cx="-6" cy="-6" r="2" fill="#0f172a" />
        <circle cx="6" cy="-6" r="2" fill="#0f172a" />
        <polygon points="-3,-1 3,-1 0,5" fill="#facc15" />
      </g>
      <BearFigure x={125} y={168} scale={0.9} />
      <NumberBadge x={58} y={54} n="1" />
    </SceneBg>
  ),
  'little-bear-2': () => (
    <SceneBg sky="#f0fdf4" ground="#86efac">
      <ellipse cx="265" cy="192" rx="68" ry="22" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
      {[230, 295].map((bx, i) => (
        <g key={i} transform={`translate(${bx}, 168)`}>
          <ellipse cx="-5" cy="-26" rx="5" ry="14" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <ellipse cx="5" cy="-26" rx="5" ry="14" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <circle cx="0" cy="-6" r="14" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
          <circle cx="-4" cy="-8" r="2" fill="#0f172a" />
          <circle cx="4" cy="-8" r="2" fill="#0f172a" />
          <circle cx="0" cy="-3" r="2.5" fill="#f472b6" />
        </g>
      ))}
      <BearFigure x={105} y={168} scale={0.88} />
      <NumberBadge x={58} y={54} n="2" />
    </SceneBg>
  ),
  'little-bear-3': () => (
    <SceneBg sky="#fffbeb" ground="#bbf7d0">
      <Tree x={260} y={140} trunkH={55} canopyR={56} fill="#22c55e" />
      {[225, 265, 300].map((sx, i) => (
        <g key={i} transform={`translate(${sx}, ${95 + (i % 2) * 20})`}>
          <path d="M-10,8 C-22,2 -22,-16 -8,-14" fill="none" stroke="#b45309" strokeWidth="7" strokeLinecap="round" />
          <circle cx="0" cy="0" r="10" fill="#d97706" stroke="#78350f" strokeWidth="1.5" />
          <circle cx="3" cy="-3" r="1.8" fill="#0f172a" />
        </g>
      ))}
      <BearFigure x={105} y={168} scale={0.88} />
      <NumberBadge x={58} y={54} n="3" />
    </SceneBg>
  ),
  'little-bear-4': () => (
    <SceneBg sky="#ecfeff" ground="#bae6fd">
      <rect x="0" y="190" width="400" height="70" fill="#38bdf8" />
      {[175, 230, 285, 340].map((fx, i) => (
        <g key={i} transform={`translate(${fx}, ${188 + (i % 2) * 14})`}>
          <ellipse cx="0" cy="8" rx="18" ry="6" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
          <circle cx="0" cy="-2" r="10" fill="#22c55e" stroke="#14532d" strokeWidth="1.8" />
          <circle cx="-4" cy="-9" r="3.5" fill="#ffffff" stroke="#14532d" strokeWidth="1" />
          <circle cx="4" cy="-9" r="3.5" fill="#ffffff" stroke="#14532d" strokeWidth="1" />
          <circle cx="-4" cy="-9" r="1.5" fill="#0f172a" />
          <circle cx="4" cy="-9" r="1.5" fill="#0f172a" />
        </g>
      ))}
      <BearFigure x={92} y={168} scale={0.86} />
      <NumberBadge x={58} y={54} n="4" />
    </SceneBg>
  ),
  'little-bear-5': () => (
    <SceneBg sky="#fdf4ff" ground="#bbf7d0">
      {[
        [170, 82, '#ec4899'],
        [225, 65, '#3b82f6'],
        [275, 95, '#eab308'],
        [320, 70, '#a855f7'],
        [350, 115, '#f97316'],
      ].map(([bx, by, col], i) => (
        <g key={i} transform={`translate(${bx}, ${by})`}>
          <ellipse cx="-8" cy="-4" rx="9" ry="6" fill={String(col)} stroke="#1e293b" strokeWidth="1.5" />
          <ellipse cx="8" cy="-4" rx="9" ry="6" fill={String(col)} stroke="#1e293b" strokeWidth="1.5" />
          <ellipse cx="-6" cy="5" rx="6" ry="5" fill={String(col)} stroke="#1e293b" strokeWidth="1.5" />
          <ellipse cx="6" cy="5" rx="6" ry="5" fill={String(col)} stroke="#1e293b" strokeWidth="1.5" />
          <line x1="0" y1="-8" x2="0" y2="9" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      <BearFigure x={100} y={168} scale={0.88} />
      <NumberBadge x={58} y={54} n="5" />
    </SceneBg>
  ),
  'little-bear-6': () => (
    <SceneBg sky="#fff7ed" ground="#86efac">
      <rect x="140" y="162" width="160" height="62" rx="8" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.5" />
      {[175, 200, 225, 250, 275].map((bx, i) => (
        <circle key={i} cx={bx} cy={176} r="10" fill="#e11d48" stroke="#881337" strokeWidth="2" />
      ))}
      <BearFigure x={92} y={168} scale={0.85} />
      <NumberBadge x={338} y={54} n="5!" />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 3: Sam and the Sun
  // =========================================================================
  'sam-sun-cover': () => (
    <SceneBg sky="#fffbeb" ground="#86efac">
      <Sun cx={320} cy={58} r={28} />
      <Cloud x={95} y={56} />
      {/* Sam */}
      <g transform="translate(175, 155)">
        <rect x="-14" y="8" width="28" height="36" rx="8" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
        <circle cx="0" cy="-14" r="18" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
        <ellipse cx="0" cy="-28" rx="24" ry="6" fill="#d97706" stroke="#78350f" strokeWidth="2" />
        <path d="M-13,-28 L-9,-42 L9,-42 L13,-28 Z" fill="#d97706" stroke="#78350f" strokeWidth="2" />
        <circle cx="-6" cy="-14" r="2.2" fill="#0f172a" />
        <circle cx="6" cy="-14" r="2.2" fill="#0f172a" />
        <path d="M-5,-7 Q0,-2 5,-7" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
      </g>
      <CatFigure x={255} y={172} />
    </SceneBg>
  ),
  'sam-sun-1': () => (
    <SceneBg sky="#fefce8" ground="#bbf7d0">
      <Sun cx={200} cy={88} r={38} />
      <Cloud x={85} y={64} scale={0.85} />
      <Cloud x={315} y={70} scale={0.8} />
    </SceneBg>
  ),
  'sam-sun-2': () => (
    <SceneBg sky="#fff7ed" ground="#e2e8f0">
      <rect x="75" y="75" width="75" height="125" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
      <circle cx="136" cy="140" r="5" fill="#facc15" />
      <g transform="translate(230, 155)">
        <rect x="-14" y="8" width="28" height="36" rx="8" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
        <circle cx="0" cy="-14" r="18" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
        <ellipse cx="0" cy="-28" rx="26" ry="6" fill="#d97706" stroke="#78350f" strokeWidth="2" />
        <path d="M-13,-28 L-9,-44 L9,-44 L13,-28 Z" fill="#d97706" stroke="#78350f" strokeWidth="2" />
        <circle cx="-6" cy="-14" r="2.2" fill="#0f172a" />
        <circle cx="6" cy="-14" r="2.2" fill="#0f172a" />
      </g>
    </SceneBg>
  ),
  'sam-sun-3': () => (
    <SceneBg sky="#f0f9ff" ground="#4ade80">
      <Sun cx={335} cy={52} r={22} />
      <g transform="translate(155, 156)">
        <rect x="-14" y="8" width="28" height="34" rx="8" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
        <circle cx="0" cy="-14" r="17" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
        <circle cx="-5" cy="-14" r="2" fill="#0f172a" />
        <circle cx="5" cy="-14" r="2" fill="#0f172a" />
      </g>
      <CatFigure x={255} y={168} />
    </SceneBg>
  ),
  'sam-sun-4': () => (
    <SceneBg sky="#f0fdf4" ground="#a16207">
      <rect x="115" y="166" width="170" height="30" rx="14" fill="#78350f" stroke="#451a03" strokeWidth="2.5" />
      {/* Red Bug */}
      <g transform="translate(200, 154)">
        <ellipse cx="0" cy="4" rx="18" ry="12" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
        <circle cx="-5" cy="2" r="2.5" fill="#0f172a" />
        <circle cx="4" cy="5" r="2.5" fill="#0f172a" />
        <circle cx="16" cy="2" r="7" fill="#1e293b" />
      </g>
    </SceneBg>
  ),
  'sam-sun-5': () => (
    <SceneBg sky="#fffbeb" ground="#bbf7d0">
      {/* Jug */}
      <g transform="translate(210, 165)">
        <path d="M-24,-25 L24,-25 L30,30 L-30,30 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
        <path d="M24,-15 C42,-15 42,12 28,12" fill="none" stroke="#0284c7" strokeWidth="5" />
      </g>
      <g transform="translate(210, 128)">
        <ellipse cx="0" cy="4" rx="16" ry="10" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
        <circle cx="14" cy="2" r="6" fill="#1e293b" />
      </g>
    </SceneBg>
  ),
  'sam-sun-6': () => (
    <SceneBg sky="#fff7ed" ground="#86efac">
      <Sun cx={85} cy={56} r={24} />
      <rect x="245" y="108" width="95" height="82" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
      <polygon points="235,108 292,68 350,108" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.5" />
      <rect x="280" y="148" width="24" height="42" fill="#78350f" />
    </SceneBg>
  ),
  'sam-sun-7': () => (
    <SceneBg sky="#fef3c7" ground="#d97706">
      <g transform="translate(200, 155)">
        <rect x="-34" y="-26" width="68" height="62" rx="10" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
        <path d="M34,-14 C56,-14 56,22 34,22" fill="none" stroke="#7f1d1d" strokeWidth="6" />
        <path d="M-12,-40 Q-18,-55 -10,-65" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        <path d="M8,-40 Q2,-55 10,-65" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      </g>
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 4: The Busy Garden
  // =========================================================================
  'busy-garden-cover': () => (
    <SceneBg sky="#f0fdf4" ground="#78350f">
      <Sun cx={335} cy={50} r={22} />
      <Flower x={120} y={125} petalColor="#ec4899" height={65} />
      <Flower x={200} y={110} petalColor="#facc15" height={80} />
      <Flower x={280} y={130} petalColor="#a855f7" height={60} />
      <Bee x={162} y={84} />
      <Bee x={248} y={96} />
    </SceneBg>
  ),
  'busy-garden-1': () => (
    <SceneBg sky="#ecfdf5" ground="#78350f">
      <ellipse cx="200" cy="222" rx="14" ry="9" fill="#d97706" stroke="#451a03" strokeWidth="2" />
      <line x1="200" y1="190" x2="200" y2="168" stroke="#15803d" strokeWidth="3" strokeDasharray="4 4" />
    </SceneBg>
  ),
  'busy-garden-2': () => (
    <SceneBg sky="#f0fdf4" ground="#78350f">
      <path d="M80,225 Q115,205 150,225 T220,225" fill="none" stroke="#f472b6" strokeWidth="10" strokeLinecap="round" />
      <path d="M245,235 Q280,215 315,235" fill="none" stroke="#fb7185" strokeWidth="10" strokeLinecap="round" />
    </SceneBg>
  ),
  'busy-garden-3': () => (
    <SceneBg sky="#e0f2fe" ground="#78350f">
      <Sun cx={320} cy={56} r={24} />
      <Cloud x={140} y={56} />
      {[110, 140, 170, 200].map((rx, i) => (
        <line key={i} x1={rx} y1="88" x2={rx - 8} y2="122" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
      ))}
      <ellipse cx="200" cy="220" rx="14" ry="9" fill="#d97706" stroke="#451a03" strokeWidth="2" />
    </SceneBg>
  ),
  'busy-garden-4': () => (
    <SceneBg sky="#f0fdf4" ground="#78350f">
      <path d="M200,215 L200,145" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="182" cy="145" rx="18" ry="9" transform="rotate(-25 182 145)" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
      <ellipse cx="218" cy="145" rx="18" ry="9" transform="rotate(25 218 145)" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
    </SceneBg>
  ),
  'busy-garden-5': () => (
    <SceneBg sky="#fefce8" ground="#86efac">
      <Flower x={145} y={120} petalColor="#facc15" height={70} />
      <Flower x={255} y={120} petalColor="#f472b6" height={70} />
    </SceneBg>
  ),
  'busy-garden-6': () => (
    <SceneBg sky="#fffbeb" ground="#bbf7d0">
      <Flower x={200} y={135} petalColor="#f43f5e" height={60} />
      <Bee x={160} y={96} />
      <Bee x={244} y={102} />
      <circle cx="200" cy="135" r="11" fill="#fde047" />
    </SceneBg>
  ),
  'busy-garden-7': () => (
    <SceneBg sky="#ecfeff" ground="#4ade80">
      <Sun cx={68} cy={52} r={22} />
      <Flower x={100} y={130} petalColor="#ec4899" height={60} />
      <Flower x={175} y={115} petalColor="#facc15" height={75} />
      <Flower x={250} y={125} petalColor="#a855f7" height={65} />
      <Flower x={320} y={135} petalColor="#f97316" height={55} />
      <Bee x={215} y={85} />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 5: Pip the Brave Penguin
  // =========================================================================
  'pip-penguin-cover': () => (
    <SceneBg sky="#e0f2fe" ground="#0284c7">
      <polygon points="0,190 0,115 165,115 190,190" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.5" />
      <PenguinFigure x={125} y={84} scale={0.9} flippersUp />
      <PenguinFigure x={290} y={185} scale={0.75} />
    </SceneBg>
  ),
  'pip-penguin-1': () => (
    <SceneBg sky="#e0f2fe" ground="#bae6fd">
      <polygon points="30,190 95,85 170,190" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
      <polygon points="140,190 220,72 300,190" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" />
      <PenguinFigure x={285} y={162} scale={0.85} />
    </SceneBg>
  ),
  'pip-penguin-2': () => (
    <SceneBg sky="#e0f2fe" ground="#0284c7">
      <polygon points="0,190 0,120 140,120 165,190" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <PenguinFigure x={92} y={88} scale={0.85} />
      <path d="M235,190 Q260,160 285,190" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
      <circle cx="260" cy="152" r="5" fill="#ffffff" />
      <circle cx="278" cy="160" r="4" fill="#ffffff" />
    </SceneBg>
  ),
  'pip-penguin-3': () => (
    <SceneBg sky="#f0f9ff" ground="#0369a1">
      <rect x="0" y="130" width="180" height="65" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <PenguinFigure x={152} y={98} scale={0.88} />
    </SceneBg>
  ),
  'pip-penguin-4': () => (
    <SceneBg sky="#e0f2fe" ground="#f8fafc">
      <PenguinFigure x={165} y={150} scale={1.1} />
      <PenguinFigure x={245} y={162} scale={0.8} />
    </SceneBg>
  ),
  'pip-penguin-5': () => (
    <SceneBg sky="#bae6fd" ground="#0284c7">
      <rect x="0" y="135" width="135" height="60" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <PenguinFigure x={168} y={102} scale={0.88} flippersUp />
    </SceneBg>
  ),
  'pip-penguin-6': () => (
    <SceneBg sky="#0284c7">
      <PenguinFigure x={200} y={135} scale={0.95} flippersUp />
      {[120, 145, 250, 275, 165, 235].map((bx, i) => (
        <circle key={i} cx={bx} cy={75 + (i % 3) * 35} r={6 + (i % 2) * 4} fill="#e0f2fe" stroke="#ffffff" strokeWidth="1.5" />
      ))}
    </SceneBg>
  ),
  'pip-penguin-7': () => (
    <SceneBg sky="#0369a1">
      <PenguinFigure x={145} y={130} scale={0.95} flippersUp />
      <Fish x={270} y={95} color="#cbd5e1" scale={0.8} />
      <Fish x={315} y={145} color="#e2e8f0" scale={0.75} />
      <Fish x={260} y={185} color="#bae6fd" scale={0.7} />
    </SceneBg>
  ),
  'pip-penguin-8': () => (
    <SceneBg sky="#e0f2fe" ground="#0284c7">
      <Sun cx={330} cy={52} r={22} />
      <rect x="85" y="155" width="230" height="45" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.5" />
      <PenguinFigure x={200} y={125} scale={0.95} flippersUp />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 6: How Clouds Make Rain
  // =========================================================================
  'clouds-rain-cover': () => (
    <SceneBg sky="#e0f2fe" ground="#22c55e">
      <Sun cx={325} cy={54} r={24} />
      <Cloud x={145} y={65} scale={1.15} fill="#e2e8f0" />
      {[115, 138, 162, 185].map((rx, i) => (
        <line key={i} x1={rx} y1="95" x2={rx - 8} y2="140" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
      ))}
      <path d="M0,225 Q120,205 240,225 T400,220 L400,260 L0,260 Z" fill="#0284c7" />
    </SceneBg>
  ),
  'clouds-rain-1': () => (
    <SceneBg sky="#fef9c3" ground="#0284c7">
      <Sun cx={200} cy={72} r={34} />
      <path d="M0,190 Q50,178 100,190 T200,190 T300,190 T400,190" fill="none" stroke="#bae6fd" strokeWidth="3" />
    </SceneBg>
  ),
  'clouds-rain-2': () => (
    <SceneBg sky="#e0f2fe" ground="#0284c7">
      <Sun cx={330} cy={52} r={22} />
      {[120, 175, 230, 285].map((vx, i) => (
        <path
          key={i}
          d={`M${vx},175 Q${vx - 12},140 ${vx},110 T${vx},60`}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="3"
          strokeDasharray="6 6"
        />
      ))}
    </SceneBg>
  ),
  'clouds-rain-3': () => (
    <SceneBg sky="#dbeafe">
      <Cloud x={200} y={115} scale={1.3} fill="#ffffff" />
      <circle cx="170" cy="115" r="4" fill="#60a5fa" />
      <circle cx="205" cy="105" r="4" fill="#60a5fa" />
      <circle cx="230" cy="120" r="4" fill="#60a5fa" />
    </SceneBg>
  ),
  'clouds-rain-4': () => (
    <SceneBg sky="#eff6ff" ground="#86efac">
      <Cloud x={135} y={76} scale={1.1} />
      <Cloud x={275} y={92} scale={0.95} />
    </SceneBg>
  ),
  'clouds-rain-5': () => (
    <SceneBg sky="#cbd5e1" ground="#64748b">
      <Cloud x={200} y={95} scale={1.4} fill="#64748b" />
      <circle cx="175" cy="105" r="6" fill="#1d4ed8" />
      <circle cx="202" cy="95" r="6" fill="#1d4ed8" />
      <circle cx="228" cy="105" r="6" fill="#1d4ed8" />
    </SceneBg>
  ),
  'clouds-rain-6': () => (
    <SceneBg sky="#e2e8f0" ground="#16a34a">
      <Cloud x={200} y={64} scale={1.2} fill="#94a3b8" />
      {[155, 180, 205, 230, 255].map((rx, i) => (
        <line key={i} x1={rx} y1="95" x2={rx - 10} y2="175" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
      ))}
      <Tree x={75} y={155} fill="#15803d" />
      <Tree x={325} y={155} fill="#15803d" />
    </SceneBg>
  ),
  'clouds-rain-7': () => (
    <SceneBg sky="#e0f2fe" ground="#4ade80">
      <polygon points="0,190 70,95 145,190" fill="#64748b" />
      <path d="M85,190 C150,205 180,245 280,220 L400,210 L400,260 L0,260 L0,225 Z" fill="#0284c7" />
      <Sun cx={335} cy={52} r={22} />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 7: Journey Through the Solar System
  // =========================================================================
  'solar-system-cover': () => (
    <SceneBg sky="#0f172a">
      <circle cx="48" cy="130" r="46" fill="#facc15" stroke="#f97316" strokeWidth="4" />
      <ellipse cx="48" cy="130" rx="115" ry="52" fill="none" stroke="#475569" strokeDasharray="4 4" />
      <ellipse cx="48" cy="130" rx="195" ry="82" fill="none" stroke="#475569" strokeDasharray="4 4" />
      <ellipse cx="48" cy="130" rx="280" ry="110" fill="none" stroke="#475569" strokeDasharray="4 4" />
      <circle cx="155" cy="112" r="12" fill="#3b82f6" />
      <circle cx="235" cy="145" r="20" fill="#fb923c" />
      <g transform="translate(318, 95) rotate(-18)">
        <ellipse cx="0" cy="0" rx="30" ry="9" fill="none" stroke="#fde68a" strokeWidth="4" />
        <circle cx="0" cy="0" r="14" fill="#eab308" />
      </g>
    </SceneBg>
  ),
  'solar-system-1': () => (
    <SceneBg sky="#0f172a">
      <circle cx="200" cy="130" r="56" fill="#fde047" stroke="#f97316" strokeWidth="6" />
      <circle cx="200" cy="130" r="76" fill="none" stroke="#94a3b8" strokeDasharray="5 5" />
      <circle cx="276" cy="130" r="8" fill="#38bdf8" />
    </SceneBg>
  ),
  'solar-system-2': () => (
    <SceneBg sky="#1e293b">
      <circle cx="200" cy="130" r="46" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="2.5" />
      <circle cx="182" cy="115" r="9" fill="#64748b" />
      <circle cx="215" cy="142" r="12" fill="#64748b" />
      <circle cx="212" cy="108" r="6" fill="#64748b" />
    </SceneBg>
  ),
  'solar-system-3': () => (
    <SceneBg sky="#1e1b4b">
      <circle cx="200" cy="130" r="54" fill="#fcd34d" stroke="#d97706" strokeWidth="3" />
      <path d="M160,115 Q200,102 240,115" fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
      <path d="M155,142 Q200,156 245,142" fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
    </SceneBg>
  ),
  'solar-system-4': () => (
    <SceneBg sky="#0f172a">
      <circle cx="180" cy="130" r="54" fill="#2563eb" stroke="#60a5fa" strokeWidth="2.5" />
      <path d="M152,110 Q175,95 190,120 Q168,145 148,132 Z" fill="#22c55e" />
      <path d="M195,125 Q218,120 222,148 Q200,162 188,145 Z" fill="#22c55e" />
      <circle cx="290" cy="88" r="16" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
    </SceneBg>
  ),
  'solar-system-5': () => (
    <SceneBg sky="#1e1b4b">
      <circle cx="200" cy="130" r="50" fill="#dc2626" stroke="#f87171" strokeWidth="2.5" />
      <circle cx="180" cy="118" r="10" fill="#991b1b" />
      <circle cx="218" cy="142" r="14" fill="#991b1b" />
    </SceneBg>
  ),
  'solar-system-6': () => (
    <SceneBg sky="#0f172a">
      <circle cx="200" cy="130" r="68" fill="#fdba74" stroke="#c2410c" strokeWidth="2.5" />
      <line x1="138" y1="108" x2="262" y2="108" stroke="#ea580c" strokeWidth="7" />
      <line x1="134" y1="134" x2="266" y2="134" stroke="#9a3412" strokeWidth="8" />
      <ellipse cx="225" cy="148" rx="16" ry="10" fill="#dc2626" />
    </SceneBg>
  ),
  'solar-system-7': () => (
    <SceneBg sky="#0f172a">
      <g transform="translate(200, 130) rotate(-18)">
        <ellipse cx="0" cy="0" rx="105" ry="28" fill="none" stroke="#fde68a" strokeWidth="8" />
        <circle cx="0" cy="0" r="46" fill="#eab308" stroke="#a16207" strokeWidth="2.5" />
        <path d="M-105,0 A105,28 0 0,0 105,0" fill="none" stroke="#fef08a" strokeWidth="8" />
      </g>
    </SceneBg>
  ),
  'solar-system-8': () => (
    <SceneBg sky="#020617">
      <circle cx="135" cy="130" r="38" fill="#67e8f9" stroke="#06b6d4" strokeWidth="2.5" />
      <circle cx="265" cy="130" r="40" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="2.5" />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 8: The Mystery of the Clockmaker's Map
  // =========================================================================
  'clockmaker-map-cover': () => (
    <SceneBg sky="#fef3c7" ground="#d97706">
      <rect x="75" y="45" width="250" height="170" rx="10" fill="#fffbeb" stroke="#78350f" strokeWidth="3" />
      <path d="M105,175 Q175,110 215,140 T300,85" fill="none" stroke="#dc2626" strokeWidth="3.5" strokeDasharray="7 5" />
      <Gear cx={295} cy={165} r={22} />
      <circle cx="115" cy="88" r="22" fill="#fde68a" stroke="#78350f" strokeWidth="2.5" />
      <line x1="115" y1="88" x2="115" y2="73" stroke="#dc2626" strokeWidth="3" />
    </SceneBg>
  ),
  'clockmaker-map-1': () => (
    <SceneBg sky="#fef3c7" ground="#78350f">
      <rect x="155" y="45" width="90" height="165" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="3" />
      <circle cx="200" cy="88" r="26" fill="#fffbeb" stroke="#451a03" strokeWidth="2.5" />
      <line x1="200" y1="88" x2="200" y2="70" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="200" y1="88" x2="215" y2="88" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="200" y1="122" x2="200" y2="178" stroke="#facc15" strokeWidth="3" />
      <circle cx="200" cy="184" r="10" fill="#facc15" stroke="#78350f" strokeWidth="2" />
    </SceneBg>
  ),
  'clockmaker-map-2': () => (
    <SceneBg sky="#fffbeb">
      <rect x="70" y="48" width="260" height="164" rx="8" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
      <path d="M105,170 L170,130 L235,145 L295,88" fill="none" stroke="#b91c1c" strokeWidth="3" strokeDasharray="6 6" />
      <text x="292" y="92" fontSize="22" fontWeight="800" fill="#b91c1c">X</text>
    </SceneBg>
  ),
  'clockmaker-map-3': () => (
    <SceneBg sky="#f0f9ff" ground="#94a3b8">
      <circle cx="200" cy="130" r="56" fill="#fef3c7" stroke="#78350f" strokeWidth="4" />
      <polygon points="200,82 210,130 190,130" fill="#dc2626" />
      <polygon points="200,178 210,130 190,130" fill="#334155" />
      <text x="200" y="74" textAnchor="middle" fontSize="14" fontWeight="800" fill="#78350f">N</text>
    </SceneBg>
  ),
  'clockmaker-map-4': () => (
    <SceneBg sky="#eff6ff" ground="#cbd5e1">
      <ellipse cx="200" cy="175" rx="95" ry="26" fill="#94a3b8" stroke="#475569" strokeWidth="2.5" />
      <rect x="184" y="108" width="32" height="65" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
      <path d="M200,108 Q170,68 155,135" fill="none" stroke="#38bdf8" strokeWidth="4" />
      <path d="M200,108 Q230,68 245,135" fill="none" stroke="#38bdf8" strokeWidth="4" />
      <Gear cx={200} cy={176} r={12} />
    </SceneBg>
  ),
  'clockmaker-map-5': () => (
    <SceneBg sky="#fff7ed" ground="#d6d3d1">
      <rect x="70" y="65" width="260" height="145" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2.5" />
      <circle cx="200" cy="130" r="44" fill="#fde68a" stroke="#78350f" strokeWidth="3" />
      <polygon points="200,130 232,148 200,142" fill="#78350f" />
    </SceneBg>
  ),
  'clockmaker-map-6': () => (
    <SceneBg sky="#fefce8" ground="#78350f">
      <g transform="translate(200, 130)">
        <circle cx="-48" cy="0" r="24" fill="none" stroke="#d97706" strokeWidth="8" />
        <rect x="-24" y="-5" width="95" height="10" rx="3" fill="#d97706" />
        <rect x="48" y="5" width="8" height="18" fill="#d97706" />
        <rect x="62" y="5" width="8" height="14" fill="#d97706" />
      </g>
    </SceneBg>
  ),
  'clockmaker-map-7': () => (
    <SceneBg sky="#eff6ff" ground="#cbd5e1">
      <Gear cx={155} cy={120} r={34} fill="#eab308" />
      <Gear cx={232} cy={155} r={26} fill="#d97706" />
      <Gear cx={245} cy={88} r={20} fill="#f59e0b" />
    </SceneBg>
  ),
  'clockmaker-map-8': () => (
    <SceneBg sky="#fef3c7" ground="#78350f">
      <rect x="115" y="135" width="170" height="70" rx="8" fill="#4c1d95" stroke="#2e1065" strokeWidth="3" />
      <circle cx="200" cy="118" r="34" fill="#e2e8f0" stroke="#475569" strokeWidth="4" />
      <line x1="200" y1="118" x2="200" y2="96" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="200" y1="118" x2="218" y2="118" stroke="#0f172a" strokeWidth="2.5" />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 9: Inventors Who Changed the World
  // =========================================================================
  'inventors-cover': () => (
    <SceneBg sky="#f0fdfa" ground="#ccfbf1">
      <Gear cx={95} cy={155} r={24} fill="#0d9488" />
      {/* Light Bulb */}
      <g transform="translate(200, 115)">
        <circle cx="0" cy="-12" r="30" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
        <rect x="-12" y="16" width="24" height="16" rx="3" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
      </g>
      {/* Airplane */}
      <g transform="translate(305, 92)">
        <polygon points="-32,8 32,-8 10,12" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
      </g>
    </SceneBg>
  ),
  'inventors-1': () => (
    <SceneBg sky="#fef3c7" ground="#d6d3d1">
      <rect x="115" y="65" width="170" height="130" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="3" />
      <rect x="145" y="115" width="110" height="45" fill="#ffffff" stroke="#475569" strokeWidth="2" />
      <line x1="200" y1="45" x2="200" y2="115" stroke="#475569" strokeWidth="8" />
    </SceneBg>
  ),
  'inventors-2': () => (
    <SceneBg sky="#f8fafc" ground="#e2e8f0">
      <rect x="115" y="75" width="85" height="115" rx="4" fill="#ffffff" stroke="#0f766e" strokeWidth="3" />
      <rect x="200" y="75" width="85" height="115" rx="4" fill="#ffffff" stroke="#0f766e" strokeWidth="3" />
      <line x1="130" y1="100" x2="185" y2="100" stroke="#64748b" strokeWidth="3" />
      <line x1="130" y1="120" x2="185" y2="120" stroke="#64748b" strokeWidth="3" />
      <line x1="215" y1="100" x2="270" y2="100" stroke="#64748b" strokeWidth="3" />
      <line x1="215" y1="120" x2="270" y2="120" stroke="#64748b" strokeWidth="3" />
    </SceneBg>
  ),
  'inventors-3': () => (
    <SceneBg sky="#1e293b">
      <circle cx="200" cy="110" r="42" fill="#fef08a" stroke="#facc15" strokeWidth="3" />
      <path d="M188,132 L188,105 Q200,88 212,105 L212,132" fill="none" stroke="#ea580c" strokeWidth="3" />
      <rect x="182" y="148" width="36" height="24" rx="4" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
    </SceneBg>
  ),
  'inventors-4': () => (
    <SceneBg sky="#0f172a" ground="#334155">
      {[85, 165, 245, 325].map((lx, i) => (
        <g key={i}>
          <rect x={lx - 3} y="105" width="6" height="85" fill="#94a3b8" />
          <circle cx={lx} cy="100" r="12" fill="#fde047" />
        </g>
      ))}
    </SceneBg>
  ),
  'inventors-5': () => (
    <SceneBg sky="#e0f2fe" ground="#fde68a">
      <g transform="translate(200, 118)">
        <rect x="-75" y="-14" width="150" height="10" rx="3" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
        <rect x="-75" y="12" width="150" height="10" rx="3" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
        <line x1="-45" y1="-4" x2="-45" y2="12" stroke="#78350f" strokeWidth="3" />
        <line x1="45" y1="-4" x2="45" y2="12" stroke="#78350f" strokeWidth="3" />
      </g>
    </SceneBg>
  ),
  'inventors-6': () => (
    <SceneBg sky="#f0fdfa" ground="#cbd5e1">
      <Gear cx={145} cy={130} r={34} fill="#0d9488" />
      <Gear cx={215} cy={130} r={28} fill="#14b8a6" />
      <rect x="255" y="78" width="68" height="104" rx="4" fill="#fef3c7" stroke="#78350f" strokeWidth="2" />
      <circle cx="278" cy="102" r="4" fill="#0f172a" />
      <circle cx="298" cy="122" r="4" fill="#0f172a" />
      <circle cx="278" cy="142" r="4" fill="#0f172a" />
    </SceneBg>
  ),
  'inventors-7': () => (
    <SceneBg sky="#f8fafc">
      <rect x="85" y="55" width="230" height="150" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="3" />
      <text x="112" y="102" fontSize="16" fontFamily="monospace" fill="#5eead4">01  START</text>
      <text x="112" y="132" fontSize="16" fontFamily="monospace" fill="#fde047">02  COMPUTE</text>
      <text x="112" y="162" fontSize="16" fontFamily="monospace" fill="#38bdf8">03  REPEAT</text>
    </SceneBg>
  ),
  'inventors-8': () => (
    <SceneBg sky="#ecfeff" ground="#99f6e4">
      <Sun cx={200} cy={78} r={26} />
      <rect x="115" y="128" width="170" height="75" rx="8" fill="#ffffff" stroke="#0f766e" strokeWidth="3" />
      <line x1="145" y1="154" x2="255" y2="154" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
      <line x1="145" y1="176" x2="225" y2="176" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />
    </SceneBg>
  ),

  // =========================================================================
  // BOOK 10: Hidden Ecosystems: From Reefs to Tundra
  // =========================================================================
  'ecosystems-cover': () => (
    <SceneBg sky="#ecfdf5">
      <rect x="20" y="20" width="175" height="105" rx="8" fill="#0284c7" />
      <Fish x={105} y={72} color="#facc15" />
      <rect x="205" y="20" width="175" height="105" rx="8" fill="#15803d" />
      <Tree x={292} y={96} trunkH={24} canopyR={24} fill="#22c55e" />
      <rect x="20" y="135" width="175" height="105" rx="8" fill="#fde68a" />
      <rect x="98" y="165" width="16" height="55" rx="8" fill="#16a34a" />
      <rect x="205" y="135" width="175" height="105" rx="8" fill="#e0f2fe" />
      <polygon points="235,220 285,165 340,220" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
    </SceneBg>
  ),
  'ecosystems-1': () => (
    <SceneBg sky="#0f172a">
      <circle cx="200" cy="130" r="64" fill="#2563eb" stroke="#60a5fa" strokeWidth="3" />
      <path d="M160,110 Q190,85 215,115 Q195,148 165,135 Z" fill="#22c55e" />
      <path d="M210,132 Q245,120 248,155 Q218,172 205,152 Z" fill="#facc15" />
    </SceneBg>
  ),
  'ecosystems-2': () => (
    <SceneBg sky="#0284c7" ground="#fde68a">
      <path d="M115,190 L115,125 M115,155 L92,135 M115,145 L138,125" stroke="#fb7185" strokeWidth="10" strokeLinecap="round" />
      <path d="M275,190 L275,130 M275,160 L252,140" stroke="#c084fc" strokeWidth="10" strokeLinecap="round" />
      <Fish x={195} y={108} color="#f97316" />
    </SceneBg>
  ),
  'ecosystems-3': () => (
    <SceneBg sky="#0369a1" ground="#f59e0b">
      <Fish x={125} y={95} color="#38bdf8" />
      <Fish x={245} y={125} color="#facc15" />
      <Fish x={180} y={162} color="#f43f5e" scale={0.85} />
    </SceneBg>
  ),
  'ecosystems-4': () => (
    <SceneBg sky="#dcfce7" ground="#15803d">
      <Tree x={110} y={145} trunkH={60} canopyR={48} fill="#166534" />
      <Tree x={210} y={135} trunkH={70} canopyR={56} fill="#15803d" />
      <Tree x={305} y={150} trunkH={55} canopyR={44} fill="#16a34a" />
    </SceneBg>
  ),
  'ecosystems-5': () => (
    <SceneBg sky="#fef3c7" ground="#f59e0b">
      <Sun cx={325} cy={52} r={24} />
      <g transform="translate(155, 190)">
        <rect x="-10" y="-85" width="20" height="85" rx="10" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
        <path d="M-10,-45 L-32,-45 L-32,-70" fill="none" stroke="#16a34a" strokeWidth="12" strokeLinecap="round" />
        <path d="M10,-55 L32,-55 L32,-78" fill="none" stroke="#16a34a" strokeWidth="12" strokeLinecap="round" />
      </g>
    </SceneBg>
  ),
  'ecosystems-6': () => (
    <SceneBg sky="#e0f2fe" ground="#ffffff">
      <polygon points="45,190 120,95 195,190" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      <polygon points="185,190 270,85 355,190" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" />
      {/* Snowy Owl */}
      <g transform="translate(270, 152)">
        <ellipse cx="0" cy="0" rx="18" ry="24" fill="#ffffff" stroke="#475569" strokeWidth="2" />
        <circle cx="-6" cy="-10" r="3" fill="#facc15" />
        <circle cx="6" cy="-10" r="3" fill="#facc15" />
        <polygon points="-3,-5 3,-5 0,0" fill="#0f172a" />
      </g>
    </SceneBg>
  ),
  'ecosystems-7': () => (
    <SceneBg sky="#f0fdf4">
      <circle cx="200" cy="54" r="22" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
      <circle cx="110" cy="145" r="26" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
      <circle cx="290" cy="145" r="26" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
      <circle cx="200" cy="212" r="26" fill="#f97316" stroke="#9a3412" strokeWidth="2" />
      <line x1="185" y1="72" x2="128" y2="124" stroke="#475569" strokeWidth="3" />
      <line x1="215" y1="72" x2="272" y2="124" stroke="#475569" strokeWidth="3" />
      <line x1="132" y1="160" x2="178" y2="196" stroke="#475569" strokeWidth="3" />
      <line x1="268" y1="160" x2="222" y2="196" stroke="#475569" strokeWidth="3" />
    </SceneBg>
  ),
  'ecosystems-8': () => (
    <SceneBg sky="#ecfeff" ground="#4ade80">
      <Sun cx={335} cy={52} r={22} />
      <Tree x={115} y={145} fill="#16a34a" />
      <Flower x={200} y={135} petalColor="#ec4899" height={55} />
      <Tree x={285} y={145} fill="#15803d" />
    </SceneBg>
  ),
};

function DefaultScene() {
  return (
    <SceneBg sky="#f8fafc" ground="#bbf7d0">
      <Sun cx={330} cy={54} r={22} />
      <Cloud x={110} y={58} />
      <rect x="135" y="108" width="130" height="86" rx="8" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
      <line x1="200" y1="108" x2="200" y2="194" stroke="#334155" strokeWidth="2.5" />
      <line x1="150" y1="132" x2="186" y2="132" stroke="#94a3b8" strokeWidth="3" />
      <line x1="150" y1="150" x2="186" y2="150" stroke="#94a3b8" strokeWidth="3" />
      <line x1="214" y1="132" x2="250" y2="132" stroke="#94a3b8" strokeWidth="3" />
      <line x1="214" y1="150" x2="250" y2="150" stroke="#94a3b8" strokeWidth="3" />
    </SceneBg>
  );
}

const ALL_SCENES: Record<string, () => ReactNode> = {
  ...SCENES,
  ...EXTRA_SCENES_P12,
  ...EXTRA_SCENES_P34,
  ...EXTRA_SCENES_P5,
};

export function BookIllustration({ illustrationKey, className }: BookIllustrationProps) {
  const renderScene = ALL_SCENES[illustrationKey] ?? DefaultScene;
  return (
    <svg
      viewBox="0 0 400 260"
      className={className}
      role="img"
      aria-label={illustrationKey.replace(/-/g, ' ')}
    >
      {renderScene()}
    </svg>
  );
}
