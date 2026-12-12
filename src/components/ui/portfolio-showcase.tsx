'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Info } from 'lucide-react';
import type { Project } from '@/lib/data';

type FilterTab = 'soluciones' | 'demos' | 'todos';

function StatusBadge({
  label,
  tone,
}: {
  label: string;
  tone: Project['statusTone'];
}) {
  const styles: Record<Project['statusTone'], { wrap: string; dot: string; ping?: boolean }> = {
    live: {
      wrap: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
      dot: 'bg-emerald-400',
      ping: true,
    },
    prototype: {
      wrap: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
      dot: 'bg-amber-400',
    },
    demo: {
      wrap: 'border-[#4a74b8]/45 bg-[#1b3661] text-[#b8d4ff]',
      dot: 'bg-sky-400',
    },
  };
  const cfg = styles[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-semibold tracking-wide ${cfg.wrap}`}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        {cfg.ping && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${cfg.dot}`}
          />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${cfg.dot}`} />
      </span>
      <span>{label}</span>
    </span>
  );
}

export default function PortfolioShowcase({ items }: { items: Project[] }) {
  const [tab, setTab] = useState<FilterTab>('soluciones');

  const solutions = items.filter((p) => p.category === 'solucion');
  const demos = items.filter((p) => p.category === 'demo');

  const visible =
    tab === 'soluciones' ? solutions : tab === 'demos' ? demos : items;

  const gridClass =
    tab === 'soluciones'
      ? 'grid-cols-1 lg:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2';

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'soluciones', label: 'Soluciones Verticales', count: solutions.length },
    { id: 'demos', label: 'Demos & Portafolio Web', count: demos.length },
    { id: 'todos', label: 'Todo el catálogo', count: items.length },
  ];

  return (
    <div>
      {/* Clean Filter Switcher */}
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#2a4572] bg-[#0e1c36]/90 p-1.5"
          role="tablist"
          aria-label="Filtrar soluciones y demos de Nodux"
        >
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-[#b7cae8] hover:bg-[#162b52] hover:text-white'
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-[#1a335e] text-[#9ec0f5]'
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-1.5 text-[11.5px] text-[#9fb7dc]">
          <Info className="h-3.5 w-3.5 shrink-0 text-sky-400" />
          <span>Cada tarjeta muestra su estado operativo real (activo, prototipo o demo).</span>
        </p>
      </div>

      {/* Cards Grid */}
      <div className={`grid gap-6 ${gridClass}`}>
        {visible.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-[#2b4570] bg-[#12223f] transition-all duration-300 hover:-translate-y-1 hover:border-[#5b8ae0] hover:shadow-[0_24px_48px_-24px_rgba(3,10,28,0.85)]"
          >
            {/* Browser Frame Preview with Real Screenshot */}
            <Link
              href={`/portafolio/${project.id}`}
              className="block border-b border-[#263f67] bg-[#0d1a31] p-4 sm:p-5"
              title={`Ver ficha técnica de ${project.title}`}
            >
              <div className="overflow-hidden rounded-lg border border-[#3c5988]/70 bg-[#0b1528] shadow-[0_18px_36px_-14px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-[1.015]">
                <div className="flex h-6 items-center gap-1.5 border-b border-[#294168] bg-[#132544] px-3">
                  <span className="h-2 w-2 rounded-full bg-[#52709e]" />
                  <span className="h-2 w-2 rounded-full bg-[#52709e]" />
                  <span className="h-2 w-2 rounded-full bg-[#52709e]" />
                  <span className="mx-auto pr-7 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#9eb9e4]">
                    {project.windowLabel}
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a1426]">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes={
                      tab === 'soluciones'
                        ? '(max-width: 1024px) 100vw, 33vw'
                        : '(max-width: 768px) 100vw, 50vw'
                    }
                  />
                  <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#081226]/75 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-[#0b1932]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      Ver ficha técnica <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Card Body */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StatusBadge label={project.statusLabel} tone={project.statusTone} />
              </div>

              <div className="mt-3 flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#9cc2ff]">
                <span>{project.sector}</span>
              </div>

              <Link href={`/portafolio/${project.id}`}>
                <h3 className="mt-1.5 font-headline text-xl font-bold leading-snug tracking-[-0.03em] text-white transition-colors group-hover:text-[#8ab8ff]">
                  {project.title}
                </h3>
              </Link>

              <p className="mt-2 text-[13.5px] leading-relaxed text-[#c1cfe5]">
                {project.description}
              </p>

              <div className="mt-3.5 rounded-lg border border-[#243d66] bg-[#0e1c36]/80 px-3 py-2.5 text-xs leading-relaxed text-[#b7c9e6]">
                <span className="font-semibold text-[#9cc2ff]">Impacto operativo: </span>
                {project.problemSolved}
              </div>

              <div className="mt-auto pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#2b4570] bg-[#0d1b33] px-2 py-0.5 text-[10.5px] font-medium text-[#c1cfe5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#243d66] pt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary/90"
                    >
                      <span>
                        {project.statusTone === 'prototype'
                          ? 'Probar prototipo'
                          : project.category === 'solucion'
                            ? 'Explorar en vivo'
                            : 'Demo en vivo'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <Link
                    href={`/portafolio/${project.id}`}
                    className="inline-flex h-9 items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold text-[#9cc2ff] transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    <span>Ficha técnica</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
