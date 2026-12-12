'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, FileCheck2, Workflow } from 'lucide-react';

interface MapLayer {
  tab: string;
  code: string;
  icon: 'sales' | 'docs' | 'sync';
  name: string;
  value: string;
  detail: string;
  badge: string;
  line: string;
  color: string;
}

const mapLayers: MapLayer[] = [
  {
    tab: 'Seguimiento',
    code: 'PILAR 01 / COMERCIAL Y AGENDA',
    icon: 'sales',
    name: 'Consultas, citas y presupuestos',
    value: '100% visible',
    detail: 'Cada oportunidad con responsable y siguiente paso claro',
    badge: 'MENOS FUGAS',
    line: '0,32 14,27 27,29 40,19 54,21 68,11 84,14 100,4',
    color: '#7dd3fc',
  },
  {
    tab: 'Control',
    code: 'PILAR 02 / DATOS Y DOCUMENTOS',
    icon: 'docs',
    name: 'Comprobantes, stock e indicadores',
    value: 'Datos claros',
    detail: 'Información ordenada y validada para decidir con números',
    badge: 'TRAZABILIDAD',
    line: '0,33 14,34 27,22 40,24 54,14 68,16 84,8 100,5',
    color: '#a5b4fc',
  },
  {
    tab: 'Integración',
    code: 'PILAR 03 / AUTOMATIZACIÓN',
    icon: 'sync',
    name: 'Conectado a lo que tu equipo ya usa',
    value: 'Sin migrar',
    detail: 'WhatsApp, correo, Excel y tus sistemas trabajando juntos',
    badge: 'FLUJO CONTINUO',
    line: '0,32 18,32 18,24 37,24 37,16 66,16 66,9 84,9 84,4 100,4',
    color: '#6ee7b7',
  },
];

const markOutline: [number, number][] = [
  [0, 0],
  [55, 0],
  [221, 145],
  [221, 0],
  [278, 0],
  [278, 242],
  [223, 242],
  [57, 97],
  [57, 242],
  [0, 242],
];

function plane([x, y]: [number, number], depth = 0): string {
  return `${116 + x * 0.98 + y * 0.42},${112 - x * 0.24 + y * 0.64 + depth}`;
}

const circuitPaths = [
  'M29 220H108L168 182H224',
  'M566 85H512L460 117H407',
  'M573 237H531L486 207H420',
];

const circuitEnds: [number, number][] = [
  [29, 220],
  [566, 85],
  [573, 237],
];

const internalNodes: [number, number][] = [
  [28, 207],
  [28, 48],
  [249, 196],
  [249, 34],
];

function LayerIcon({ type }: { type: MapLayer['icon'] }) {
  if (type === 'sales') return <TrendingUp className="h-3.5 w-3.5" />;
  if (type === 'docs') return <FileCheck2 className="h-3.5 w-3.5" />;
  return <Workflow className="h-3.5 w-3.5" />;
}

export default function OperationMap() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const layer = mapLayers[active];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % mapLayers.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="nodux-materialize relative min-w-0 overflow-hidden rounded-xl border border-[#4a74d6]/70 text-[#f4f8ff] shadow-[0_24px_56px_-22px_rgba(15,43,106,0.58),0_2px_10px_rgba(7,28,84,0.2)] transition-shadow duration-300 hover:shadow-[0_28px_64px_-20px_rgba(37,99,235,0.48)]"
      style={{
        background:
          'radial-gradient(ellipse at 64% 12%, #295cca 0%, #14357e 52%, #0b204e 96%)',
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-label="Mapa operativo interactivo de soluciones Nodux"
    >
      {/* Top Telemetry Header */}
      <div className="flex min-h-[44px] items-center justify-between border-b border-[#a4c5ff]/25 bg-[#0e265a]/80 px-4 font-mono text-[10px] font-semibold tracking-[0.13em] text-[#dfebff]">
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-300" />
          </span>
          NODUX // MAPA OPERATIVO
        </span>
        <span className="flex items-center gap-2 text-[#a8c5fb]">
          <span className="hidden sm:inline rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-[#cfe2ff]">
            {paused ? 'INSPECCIÓN' : 'EN VIVO'}
          </span>
          <span>0{active + 1} / 03</span>
        </span>
      </div>

      {/* Isometric Blueprint Stage */}
      <div className="nodux-operation-stage relative overflow-hidden">
        <div
          className="nodux-grid-scanline pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-sky-300/[0.08] to-transparent"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-2.5 border border-[#aac7ff]/20" />
        <svg viewBox="0 0 600 324" className="relative block h-auto w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="nodux-mark-top" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#ecfaff" />
              <stop offset="0.55" stopColor="#9cc0ff" />
              <stop offset="1" stopColor="#699bff" />
            </linearGradient>
            <linearGradient id="nodux-mark-side" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#5487f7" />
              <stop offset="1" stopColor="#183d9e" />
            </linearGradient>
            <radialGradient id="nodux-floor-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={layer.color} stopOpacity="0.28" />
              <stop offset="100%" stopColor={layer.color} stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="300" cy="186" rx="190" ry="66" fill="url(#nodux-floor-glow)" className="transition-all duration-500" />

          {/* Isometric Floor Grid */}
          <g fill="none" stroke="#b1ccff" strokeOpacity="0.22">
            {Array.from({ length: 11 }, (_, i) => (
              <polyline
                key={`a${i}`}
                points={`${plane([-55 + i * 38, -40], 43)} ${plane([-55 + i * 38, 290], 43)}`}
              />
            ))}
            {Array.from({ length: 9 }, (_, i) => (
              <polyline
                key={`b${i}`}
                points={`${plane([-55, -40 + i * 41.25], 43)} ${plane([325, -40 + i * 41.25], 43)}`}
              />
            ))}
            <ellipse
              cx="300"
              cy="176"
              rx="259"
              ry="92"
              transform="rotate(-14 300 176)"
              strokeDasharray="4 8"
              className="nodux-orbit-ring"
              strokeOpacity="0.38"
            />
          </g>

          {/* Active & Standby Circuit Paths */}
          <g fill="none" strokeWidth="1.6" strokeLinejoin="round">
            {circuitPaths.map((path, i) => (
              <g key={path}>
                <path
                  d={path}
                  stroke={active === i ? layer.color : '#7098ef'}
                  opacity={active === i ? 1 : 0.42}
                  className="transition-all duration-300"
                />
                {active !== i && (
                  <path
                    className="nodux-map-signal-soft"
                    d={path}
                    pathLength={100}
                    stroke="#9bc2ff"
                    strokeWidth="2"
                  />
                )}
              </g>
            ))}
            <path
              key={active}
              className="nodux-map-signal"
              d={circuitPaths[active]}
              pathLength={100}
              stroke="#ffffff"
              strokeWidth="3.2"
            />
          </g>

          {/* Extruded 3D Monogram "N" with Gentle Levitation */}
          <g
            className="nodux-monogram-float"
            strokeLinejoin="round"
            strokeWidth="1.1"
            style={{ filter: 'drop-shadow(0 16px 16px rgba(7, 30, 109, 0.58))' }}
          >
            {markOutline.map((point, i) => {
              const next = markOutline[(i + 1) % markOutline.length];
              if (![1, 3, 5, 6, 7, 8, 9].includes(i)) return null;
              return (
                <polygon
                  key={i}
                  points={[plane(point), plane(next), plane(next, 34), plane(point, 34)].join(' ')}
                  fill="url(#nodux-mark-side)"
                  stroke="#7dabff"
                />
              );
            })}
            <polygon
              points={markOutline.map((point) => plane(point)).join(' ')}
              fill="url(#nodux-mark-top)"
              stroke="#e4f3ff"
            />
            <polyline
              points={internalNodes.map((point) => plane(point)).join(' ')}
              fill="none"
              stroke="#284caa"
              strokeOpacity="0.73"
              strokeDasharray="2 5"
              strokeWidth="1.6"
            />
            {internalNodes.map((point) => {
              const [cx, cy] = plane(point).split(',');
              return (
                <circle
                  key={point.join('-')}
                  cx={cx}
                  cy={cy}
                  r="4"
                  fill="#d6edff"
                  stroke="#416bc7"
                />
              );
            })}
          </g>

          {/* Endpoint Nodes with Active Radar Beacon */}
          {circuitEnds.map(([x, y], i) => (
            <g
              key={`${x}-${y}`}
              transform={`translate(${x} ${y})`}
              fill="none"
              stroke={active === i ? layer.color : '#7098ef'}
            >
              {active === i && (
                <circle r="10" stroke={layer.color} strokeWidth="1.5" className="nodux-beacon-ring" />
              )}
              <circle r="8.5" opacity={active === i ? '0.95' : '0.45'} />
              <rect
                x="-2.5"
                y="-2.5"
                width="5"
                height="5"
                fill={active === i ? layer.color : '#7098ef'}
              />
            </g>
          ))}

          {/* Blueprint Coordinate Markers */}
          <g fill="#bad0ff" className="font-mono text-[10px] font-semibold tracking-[0.13em]">
            <text x="24" y="34">
              + OPERACIÓN REAL
            </text>
            <text x="515" y="309">
              0{active + 1} / 03
            </text>
          </g>
        </svg>

        {/* Bottom-left Layer Pill */}
        <div
          key={layer.code}
          className="nodux-reading-enter absolute bottom-3.5 left-4 flex items-center gap-2 border border-[#a4c5ff]/35 bg-[#102964]/95 px-2.5 py-1 font-mono text-[9.5px] font-semibold tracking-[0.12em] text-[#e6efff] backdrop-blur-sm"
        >
          <span className="inline-block h-1.5 w-1.5 rotate-45" style={{ backgroundColor: layer.color }} />
          {layer.code}
        </div>
      </div>

      {/* Interactive Layer Console */}
      <div className="border-t border-[#a4c5ff]/25 bg-[#0c1f48] px-4 py-3.5">
        {/* Indicador de pilares: lectura en progreso, no botones */}
        <div className="grid grid-cols-3 gap-3" role="group" aria-label="Pilares operativos de Nodux">
          {mapLayers.map((item, i) => {
            const isSelected = active === i;
            return (
              <button
                type="button"
                key={item.tab}
                aria-pressed={isSelected}
                aria-label={`Ver pilar ${item.tab}`}
                onClick={() => setActive(i)}
                className="group/pill flex min-w-0 flex-col items-start gap-1.5 text-left"
              >
                <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-[#6888c3]/30">
                  {isSelected && (
                    <span
                      key={`prog-${active}-${paused}`}
                      className={`absolute inset-y-0 left-0 rounded-full ${
                        paused ? 'w-full' : 'nodux-tab-progress-bar w-full'
                      }`}
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span
                  className={`flex items-center gap-1.5 text-[11px] font-semibold transition-colors ${
                    isSelected ? 'text-white' : 'text-[#9fb4da] group-hover/pill:text-[#dbe7ff]'
                  }`}
                >
                  <LayerIcon type={item.icon} />
                  <span className="truncate">{item.tab}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Telemetry Readout */}
        <div
          className="mt-3 flex min-h-[68px] items-end justify-between gap-3 border-t border-[#7b9ac7]/20 pt-2.5"
          aria-live="polite"
        >
          <div key={active} className="nodux-reading-enter min-w-0">
            <span className="block text-[11px] font-semibold text-[#cdddf9]">{layer.name}</span>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
              <strong className="font-headline text-[26px] font-bold leading-none tracking-tight text-white">
                {layer.value}
              </strong>
              <span className="text-[11px] text-[#bad0f2]">{layer.detail}</span>
            </div>
          </div>

          <div className="w-[106px] shrink-0 text-right" aria-hidden="true">
            <svg viewBox="0 0 100 38" className="block h-7 w-full">
              <path d="M0 36H100M0 19H100" stroke="#5575b3" strokeOpacity="0.55" />
              <polyline
                key={`spark-${active}`}
                points={layer.line}
                fill="none"
                stroke={layer.color}
                strokeWidth="2.2"
                vectorEffect="non-scaling-stroke"
                className="nodux-spark-line"
              />
            </svg>
            <span className="mt-1 inline-block font-mono text-[8px] font-semibold tracking-[0.11em] text-[#a5c1f0]">
              {layer.badge}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
