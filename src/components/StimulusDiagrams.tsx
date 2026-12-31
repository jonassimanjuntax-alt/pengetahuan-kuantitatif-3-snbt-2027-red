import React from 'react';
import { Q4_MAXIMAL_LINES, getQ4Vertices } from '../utils/triangleCounter';

/**
 * Q4 Coordinate Grid Triangle Counting Diagram
 * Generated directly from Q4_MAXIMAL_LINES so the visual matches the exact
 * mathematical enumeration (30 triangles).
 */
export const Q4GridDiagram: React.FC = () => {
  const padLeft = 58;
  const padTop = 44;
  const padBottom = 40;
  const padRight = 46;
  const size = 280;
  const step = size / 4; // 70px per unit

  const toX = (x: number) => padLeft + x * step;
  const toY = (y: number) => padTop + (4 - y) * step;

  const vertices = getQ4Vertices();

  // Offset labels carefully so zero labels collide with lines
  const getLabelOffset = (x: number, y: number): { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' } => {
    if (x === 0 && y === 0) return { dx: 0, dy: 18, anchor: 'middle' };
    if (x === 0 && y < 4) return { dx: -10, dy: 4, anchor: 'end' };
    if (y === 4) return { dx: 0, dy: -11, anchor: 'middle' };
    if (x === y) return { dx: 10, dy: 14, anchor: 'start' };
    if (x === 1 && y === 3) return { dx: 11, dy: -4, anchor: 'start' };
    if (x === 1 && y === 2) return { dx: 8, dy: 15, anchor: 'start' };
    return { dx: 8, dy: -7, anchor: 'start' };
  };

  return (
    <div className="w-full flex justify-center">
      <svg
        viewBox={`0 0 ${padLeft + size + padRight} ${padTop + size + padBottom}`}
        className="w-full max-w-[400px] h-auto select-none"
        role="img"
        aria-label="Bangun datar kisi koordinat 0 sampai 4 dengan garis diagonal utama dan dua segmen silang berpotongan di (1,3)"
      >
        <defs>
          <linearGradient id="q4Fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#eff6ff" />
            <stop offset="100%" stopColor="#ecfeff" />
          </linearGradient>
        </defs>

        {/* Subtle filled outer triangle background */}
        <polygon
          points={`${toX(0)},${toY(0)} ${toX(0)},${toY(4)} ${toX(4)},${toY(4)}`}
          fill="url(#q4Fill)"
        />

        {/* Faint highlight on the crossed square [0,2]x[2,4] for clean readability */}
        <rect
          x={toX(0)}
          y={toY(4)}
          width={step * 2}
          height={step * 2}
          fill="#dbeafe"
          fillOpacity="0.32"
        />

        {/* Base maximal drawn lines */}
        {Q4_MAXIMAL_LINES.map((line, i) => {
          const isExtraDiag = i >= 9;
          return (
            <line
              key={`seg-${i}`}
              x1={toX(line.a[0])}
              y1={toY(line.a[1])}
              x2={toX(line.b[0])}
              y2={toY(line.b[1])}
              stroke={isExtraDiag ? '#0284c7' : '#0f254b'}
              strokeWidth={isExtraDiag ? 2.4 : 2.3}
              strokeLinecap="round"
            />
          );
        })}

        {/* Vertices and crisp labels */}
        {vertices.map((pt) => {
          const off = getLabelOffset(pt.x, pt.y);
          const isCenter = pt.x === 1 && pt.y === 3;
          return (
            <g key={pt.id}>
              <circle
                cx={toX(pt.x)}
                cy={toY(pt.y)}
                r={isCenter ? 4.2 : 3.2}
                fill={isCenter ? '#0284c7' : '#0f254b'}
                stroke="#ffffff"
                strokeWidth={1.2}
              />
              <text
                x={toX(pt.x) + off.dx}
                y={toY(pt.y) + off.dy}
                textAnchor={off.anchor}
                fontSize="11.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight={isCenter ? '700' : '600'}
                fill={isCenter ? '#0369a1' : '#1e293b'}
                stroke="#ffffff"
                strokeWidth="3.5"
                paintOrder="stroke fill"
              >
                {pt.id}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Q9–Q11 Triangle PQR Prism Base Diagram on Cartesian plane.
 * Exact scaled coordinates: Q(1,2), R(7,10), P(9,1). No answer hints leaked!
 */
export const Q9TriangleDiagram: React.FC = () => {
  const width = 420;
  const height = 360;
  const padLeft = 48;
  const padBottom = 42;
  const padTop = 26;
  const padRight = 32;
  const maxCoord = 11;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toX = (x: number) => padLeft + (x / maxCoord) * plotW;
  const toY = (y: number) => padTop + plotH - (y / maxCoord) * plotH;

  const Q = { x: 1, y: 2, label: 'Q(1, 2)' };
  const R = { x: 7, y: 10, label: 'R(7, 10)' };
  const P = { x: 9, y: 1, label: 'P(9, 1)' };

  const ticks = [0, 2, 4, 6, 8, 10];

  return (
    <div className="w-full flex justify-center">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-[420px] h-auto select-none"
        role="img"
        aria-label="Segitiga PQR pada bidang Kartesius dengan koordinat Q(1,2), R(7,10), dan P(9,1)"
      >
        <defs>
          <linearGradient id="pqrFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#cffafe" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Faint coordinate grid */}
        {Array.from({ length: maxCoord + 1 }, (_, i) => (
          <g key={`grid-${i}`}>
            <line
              x1={toX(i)}
              y1={toY(0)}
              x2={toX(i)}
              y2={toY(maxCoord)}
              stroke="#e2e8f0"
              strokeWidth={i === 0 ? 0 : 1}
            />
            <line
              x1={toX(0)}
              y1={toY(i)}
              x2={toX(maxCoord)}
              y2={toY(i)}
              stroke="#e2e8f0"
              strokeWidth={i === 0 ? 0 : 1}
            />
          </g>
        ))}

        {/* Axes */}
        <line
          x1={toX(0)}
          y1={toY(0)}
          x2={toX(maxCoord) + 10}
          y2={toY(0)}
          stroke="#334155"
          strokeWidth={1.8}
        />
        <line
          x1={toX(0)}
          y1={toY(0)}
          x2={toX(0)}
          y2={toY(maxCoord) - 10}
          stroke="#334155"
          strokeWidth={1.8}
        />
        <text
          x={toX(maxCoord) + 14}
          y={toY(0) + 4}
          fontSize="12"
          fontFamily="Outfit, sans-serif"
          fontWeight="700"
          fill="#0f172a"
        >
          x
        </text>
        <text
          x={toX(0) - 4}
          y={toY(maxCoord) - 14}
          fontSize="12"
          fontFamily="Outfit, sans-serif"
          fontWeight="700"
          fill="#0f172a"
        >
          y
        </text>

        {/* Axis tick labels */}
        {ticks.map((t) => (
          <g key={`tk-${t}`}>
            <text
              x={toX(t)}
              y={toY(0) + 18}
              textAnchor="middle"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
              fill="#64748b"
            >
              {t}
            </text>
            {t > 0 && (
              <text
                x={toX(0) - 10}
                y={toY(t) + 4}
                textAnchor="end"
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
                fill="#64748b"
              >
                {t}
              </text>
            )}
          </g>
        ))}

        {/* Triangle PQR */}
        <polygon
          points={`${toX(Q.x)},${toY(Q.y)} ${toX(R.x)},${toY(R.y)} ${toX(P.x)},${toY(P.y)}`}
          fill="url(#pqrFill)"
          stroke="#0f254b"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* Subtle dashed coordinate guides for vertices */}
        {[Q, R, P].map((pt) => (
          <g key={`guide-${pt.label}`}>
            <line
              x1={toX(pt.x)}
              y1={toY(pt.y)}
              x2={toX(pt.x)}
              y2={toY(0)}
              stroke="#0284c7"
              strokeWidth={1}
              strokeDasharray="3 4"
              opacity={0.45}
            />
            <line
              x1={toX(pt.x)}
              y1={toY(pt.y)}
              x2={toX(0)}
              y2={toY(pt.y)}
              stroke="#0284c7"
              strokeWidth={1}
              strokeDasharray="3 4"
              opacity={0.45}
            />
          </g>
        ))}

        {/* Vertex dots */}
        <circle cx={toX(Q.x)} cy={toY(Q.y)} r={5} fill="#2563eb" stroke="#ffffff" strokeWidth={1.8} />
        <circle cx={toX(R.x)} cy={toY(R.y)} r={5} fill="#2563eb" stroke="#ffffff" strokeWidth={1.8} />
        <circle cx={toX(P.x)} cy={toY(P.y)} r={5} fill="#0891b2" stroke="#ffffff" strokeWidth={1.8} />

        {/* Vertex labels */}
        <text
          x={toX(Q.x) + 4}
          y={toY(Q.y) + 20}
          textAnchor="start"
          fontSize="12.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fill="#0f254b"
        >
          {Q.label}
        </text>
        <text
          x={toX(R.x)}
          y={toY(R.y) - 12}
          textAnchor="middle"
          fontSize="12.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fill="#0f254b"
        >
          {R.label}
        </text>
        <text
          x={toX(P.x)}
          y={toY(P.y) - 12}
          textAnchor="start"
          fontSize="12.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fill="#0e7490"
        >
          {P.label}
        </text>
      </svg>
    </div>
  );
};

/**
 * Exclusive Futuristic Quantitative Visual Illustration for the Cover Screen.
 * Combines coordinate geometry, quadratic curve, tangent line, statistical bars,
 * and subtle mathematical symbols in navy, electric blue, cyan, and neon accents.
 */
export const CoverMathIllustration: React.FC = () => {
  return (
    <svg
      viewBox="0 0 520 420"
      className="w-full h-auto max-w-[520px] select-none"
      role="img"
      aria-label="Ilustrasi visual matematika kuantitatif berisi kurva fungsi, grafik batang statistika, dan geometri koordinat"
    >
      <defs>
        <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="barGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.35" />
        </linearGradient>
        <filter id="glowLine" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer refined frame */}
      <rect
        x="18"
        y="18"
        width="484"
        height="384"
        rx="24"
        fill="rgba(7, 20, 48, 0.72)"
        stroke="rgba(56, 189, 248, 0.28)"
        strokeWidth="1.5"
      />

      {/* Coordinate grid inside */}
      {[90, 140, 190, 240, 290, 340].map((y) => (
        <line key={`hy-${y}`} x1="52" y1={y} x2="468" y2={y} stroke="rgba(148, 163, 184, 0.12)" strokeWidth="1" />
      ))}
      {[100, 160, 220, 280, 340, 400].map((x) => (
        <line key={`vx-${x}`} x1={x} y1="62" x2={x} y2="356" stroke="rgba(148, 163, 184, 0.12)" strokeWidth="1" />
      ))}

      {/* Statistical distribution bars */}
      {[
        { x: 76, h: 48 },
        { x: 112, h: 86 },
        { x: 148, h: 128 },
        { x: 184, h: 98 },
        { x: 220, h: 64 },
      ].map((b, i) => (
        <rect
          key={`bar-${i}`}
          x={b.x}
          y={336 - b.h}
          width="24"
          height={b.h}
          rx="5"
          fill="url(#barGrad)"
        />
      ))}

      {/* Geometric triangle overlay (right side) */}
      <polygon
        points="296,318 446,318 398,136"
        fill="rgba(59, 130, 246, 0.12)"
        stroke="rgba(34, 211, 238, 0.55)"
        strokeWidth="1.8"
      />
      {/* Altitude dashed line */}
      <line
        x1="398"
        y1="136"
        x2="398"
        y2="318"
        stroke="rgba(167, 139, 250, 0.7)"
        strokeWidth="1.4"
        strokeDasharray="5 5"
      />
      {/* Right-angle marker */}
      <polyline
        points="386,318 386,306 398,306"
        fill="none"
        stroke="rgba(167, 139, 250, 0.8)"
        strokeWidth="1.4"
      />

      {/* Area under smooth IRT-like / normal curve */}
      <path
        d="M 56 336 C 120 330, 155 152, 238 112 C 318 74, 372 246, 464 118 L 464 336 Z"
        fill="url(#areaGrad)"
      />

      {/* Glowing analytical curve */}
      <path
        d="M 56 336 C 120 330, 155 152, 238 112 C 318 74, 372 246, 464 118"
        fill="none"
        stroke="url(#curveGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
        filter="url(#glowLine)"
      />

      {/* Tangent secant line */}
      <line
        x1="168"
        y1="205"
        x2="342"
        y2="82"
        stroke="rgba(236, 72, 153, 0.75)"
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />

      {/* Glowing intersection points */}
      {[
        { x: 238, y: 112, c: '#22d3ee' },
        { x: 398, y: 136, c: '#a78bfa' },
        { x: 296, y: 318, c: '#38bdf8' },
        { x: 446, y: 318, c: '#38bdf8' },
      ].map((p, idx) => (
        <g key={`node-${idx}`}>
          <circle cx={p.x} cy={p.y} r="9" fill={p.c} opacity="0.22" />
          <circle cx={p.x} cy={p.y} r="4.5" fill={p.c} stroke="#ffffff" strokeWidth="1.6" />
        </g>
      ))}

      {/* Clean crisp mathematical annotations */}
      <text x="64" y="64" fill="#7dd3fc" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">
        P(θ) = c + (1−c) / (1 + e⁻ᵃ⁽ᶿ⁻ᵇ⁾)
      </text>
      <text x="242" y="96" fill="#e0f2fe" fontFamily="JetBrains Mono, monospace" fontSize="11.5">
        P(xₚ, yₚ)
      </text>
      <text x="406" y="232" fill="#ddd6fe" fontFamily="JetBrains Mono, monospace" fontSize="12">
        t ⊥ a
      </text>
      <text x="355" y="346" fill="#bae6fd" fontFamily="JetBrains Mono, monospace" fontSize="11.5">
        L = ½ · a · t
      </text>
      <text x="68" y="376" fill="rgba(186, 230, 253, 0.85)" fontFamily="Outfit, sans-serif" fontSize="12.5" fontWeight="600">
        Aljabar · Geometri · Statistika · Trigonometri · Penalaran
      </text>

      {/* Main bottom X axis */}
      <line x1="52" y1="336" x2="468" y2="336" stroke="rgba(148, 163, 184, 0.45)" strokeWidth="1.5" />
    </svg>
  );
};
