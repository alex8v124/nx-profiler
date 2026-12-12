import Image from 'next/image';

/**
 * Fondo inmersivo del hero: una "vista aérea" de nuestros productos reales,
 * inclinada en perspectiva y en lenta deriva, oscurecida para que el texto
 * respire. Toques cálidos de luz para que se sienta cercano, no frío.
 */
const screens = [
  '/images/portfolio/puquio.png',
  '/images/portfolio/sillon-vivo.png',
  '/images/portfolio/nodux-valoriza.png',
  '/images/portfolio/nx-e-commerce.png',
  '/images/portfolio/nx-educa.png',
  '/images/portfolio/nx-web-corp.png',
  '/images/portfolio/nx-aut.png',
];

// Cada columna arranca en un producto distinto para que no se repitan en fila.
const columns = [0, 3, 1, 5, 2, 4].map((offset) =>
  Array.from({ length: 4 }, (_, i) => screens[(offset + i * 2) % screens.length]),
);

function ScreenTile({ src }: { src: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b1528] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)]">
      <div className="flex h-4 items-center gap-1 border-b border-white/10 bg-[#111d35] px-2">
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      </div>
      <div className="relative aspect-[16/10] w-full">
        <Image src={src} alt="" fill sizes="340px" quality={55} className="object-cover object-top" />
      </div>
    </div>
  );
}

export default function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#050a14]" aria-hidden="true">
      {/* Mesa de trabajo inclinada con nuestros productos */}
      <div className="nodux-hero-plane absolute left-[-30%] top-[-40%] h-[190%] w-[160%] sm:left-[10%] sm:w-[130%] lg:left-[34%] lg:top-[-55%] lg:h-[210%] lg:w-[120%]">
        <div className="grid h-full grid-cols-6 gap-6">
          {columns.map((col, ci) => (
            <div key={ci} className="relative h-full overflow-hidden">
              <div
                className={`nodux-hero-drift flex flex-col gap-6 ${ci % 2 ? 'nodux-hero-drift-reverse' : ''}`}
                style={{ animationDuration: `${70 + ci * 9}s` }}
              >
                {[...col, ...col].map((src, i) => (
                  <ScreenTile key={`${ci}-${i}`} src={src} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Luz cálida, como la de una oficina al atardecer */}
      <div className="absolute right-[6%] top-[-10%] h-[70%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(255,170,90,0.22),transparent)] blur-2xl" />
      <div className="absolute bottom-[-20%] right-[30%] h-[55%] w-[45%] rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.25),transparent)] blur-2xl" />

      {/* Velos para que el texto respire */}
      <div className="absolute inset-0 bg-[#050a14]/80 lg:hidden" />
      <div className="absolute inset-0 hidden lg:block bg-[linear-gradient(90deg,#050a14_0%,rgba(5,10,20,0.94)_30%,rgba(5,10,20,0.55)_58%,rgba(5,10,20,0.3)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,20,0.55)_0%,transparent_22%,transparent_70%,#050a14_100%)]" />

      {/* Cuadrícula técnica y grano fino */}
      <div className="nodux-hero-blueprint absolute inset-0 opacity-60" />
      <div className="nodux-hero-grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
    </div>
  );
}
