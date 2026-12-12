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
    code: 'PILAR 01 · COMERCIAL Y AGENDA',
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
    code: 'PILAR 02 · DATOS Y DOCUMENTOS',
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
    code: 'PILAR 03 · AUTOMATIZACIÓN',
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

function LayerIcon({ type }: { type: MapLayer['icon'] }) {
  if (type === 'sales') return <TrendingUp className="h-4 w-4" />;
  if (type === 'docs') return <FileCheck2 className="h-4 w-4" />;
  return <Workflow className="h-4 w-4" />;
}

/**
 * Marca "N" isométrica como fondo decorativo: aporta identidad sin competir
 * con la información de los pilares.
 */
function BlueprintBackdrop() {
  return (
    <svg
      viewBox="0 0 600 324"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nodux-mark-top-bg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ecfaff" />
          <stop offset="0.55" stopColor="#9cc0ff" />
          <stop offset="1" stopColor="#699bff" />
        </linearGradient>
        <linearGradient id="nodux-mark-side-bg" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#5487f7" />
          <stop offset="1" stopColor="#183d9e" />
        </linearGradient>
      </defs>

      <g fill="none" stroke="#b1ccff" strokeOpacity="0.14">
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
          strokeOpacity="0.3"
        />
      </g>

      <g className="nodux-monogram-float" opacity="0.16" strokeLinejoin="round" strokeWidth="1.1">
        {markOutline.map((point, i) => {
          const next = markOutline[(i + 1) % markOutline.length];
          if (![1, 3, 5, 6, 7, 8, 9].includes(i)) return null;
          return (
            <polygon
              key={i}
              points={[plane(point), plane(next), plane(next, 34), plane(point, 34)].join(' ')}
              fill="url(#nodux-mark-side-bg)"
              stroke="#7dabff"
            />
          );
        })}
        <polygon
          points={markOutline.map((point) => plane(point)).join(' ')}
          fill="url(#nodux-mark-top-bg)"
          stroke="#e4f3ff"
        />
      </g>
    </svg>
  );
}

export default function OperationMap() {
  return (
    <div
      className="nodux-materialize relative min-w-0 overflow-hidden rounded-xl border border-[#4a74d6]/70 backdrop-blur-md text-[#f4f8ff] shadow-[0_24px_56px_-22px_rgba(15,43,106,0.58),0_2px_10px_rgba(7,28,84,0.2)]"
      style={{
        background:
          'radial-gradient(ellipse at 64% 12%, rgba(41,92,202,0.78) 0%, rgba(20,53,126,0.8) 52%, rgba(11,32,78,0.86) 96%)',
      }}
      aria-label="Los tres pilares operativos de Nodux"
    >
      {/* Encabezado */}
      <div className="relative z-10 flex min-h-[44px] items-center justify-between border-b border-[#a4c5ff]/25 bg-[#0e265a]/80 px-5 font-mono text-[10px] font-semibold tracking-[0.13em] text-[#dfebff]">
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-300" />
          </span>
          NODUX // MAPA OPERATIVO
        </span>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-[#cfe2ff]">
          3 PILARES
        </span>
      </div>

      {/* Los tres pilares visibles a la vez, con la N como fondo */}
      <div className="nodux-operation-stage relative">
        <BlueprintBackdrop />

        <ul className="relative z-10 divide-y divide-[#a4c5ff]/15">
          {mapLayers.map((layer) => (
            <li
              key={layer.code}
              className="group flex items-center gap-4 px-5 py-5 transition-colors duration-200 hover:bg-white/[0.04] sm:gap-5 sm:py-6"
            >
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border bg-[#0c1f48]/80"
                style={{ color: layer.color, borderColor: `${layer.color}55` }}
              >
                <LayerIcon type={layer.icon} />
              </span>

              <div className="min-w-0 flex-1">
                <span
                  className="block font-mono text-[9.5px] font-semibold tracking-[0.12em]"
                  style={{ color: layer.color }}
                >
                  {layer.code}
                </span>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <strong className="font-headline text-[22px] sm:text-[24px] font-bold leading-none tracking-tight text-white">
                    {layer.value}
                  </strong>
                  <span className="text-[12px] font-semibold text-[#cdddf9]">{layer.name}</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-[#bad0f2]">{layer.detail}</p>
              </div>

              <div className="hidden w-[92px] shrink-0 text-right sm:block" aria-hidden="true">
                <svg viewBox="0 0 100 38" className="block h-7 w-full">
                  <path d="M0 36H100M0 19H100" stroke="#5575b3" strokeOpacity="0.45" />
                  <polyline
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
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
