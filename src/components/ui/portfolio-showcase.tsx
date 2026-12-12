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

/**
 * Panel inmersivo de una solución propia: ocupa todo el ancho, se apila en
 * vertical y usa la gama de color de cada producto para que cada uno respire.
 */
function SolutionPanel({ project, index }: { project: Project; index: number }) {
  const theme = project.theme ?? {
    accent: '#5b8ae0',
    soft: '#d6e6ff',
    surface: '#12223f',
    border: '#2b4570',
  };
  const reversed = index % 2 === 1;

  return (
    <article
      className="group relative overflow-hidden rounded-2xl border transition-shadow duration-500 hover:shadow-[0_32px_70px_-30px_rgba(0,0,0,0.9)]"
      style={{
        borderColor: theme.border,
        background: `radial-gradient(ellipse at ${reversed ? '15%' : '85%'} 0%, ${theme.accent}26 0%, transparent 55%), linear-gradient(160deg, ${theme.surface} 0%, #0b1528 100%)`,
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)` }}
        aria-hidden="true"
      />

      <div
        className={`grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:gap-14 lg:p-14 ${
          reversed ? 'lg:grid-cols-[1fr_1.15fr]' : 'lg:grid-cols-[1.15fr_1fr]'
        }`}
      >
        {/* Vista previa grande del producto */}
        <Link
          href={`/portafolio/${project.id}`}
          className={`block ${reversed ? 'lg:order-2' : ''}`}
          title={`Ver detalles de ${project.title}`}
        >
          <div
            className="overflow-hidden rounded-xl border bg-[#0b1528] transition-transform duration-700 group-hover:-translate-y-1"
            style={{
              borderColor: theme.border,
              boxShadow: `0 30px 60px -28px ${theme.accent}55, 0 18px 36px -18px rgba(0,0,0,0.7)`,
            }}
          >
            <div
              className="flex h-7 items-center gap-1.5 border-b px-3"
              style={{ borderColor: theme.border, backgroundColor: theme.surface }}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.accent }} />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span
                className="mx-auto pr-7 font-mono text-[9.5px] font-semibold tracking-[0.14em]"
                style={{ color: theme.soft }}
              >
                {project.windowLabel}
              </span>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover object-top transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </div>
        </Link>

        {/* Mensaje del producto */}
        <div className={reversed ? 'lg:order-1' : ''}>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="font-mono text-xs font-bold tracking-[0.16em]"
              style={{ color: theme.accent }}
            >
              0{index + 1}
            </span>
            <StatusBadge label={project.statusLabel} tone={project.statusTone} />
          </div>

          <div className="mt-5 text-sm font-semibold tracking-wide" style={{ color: theme.soft }}>
            {project.sector}
          </div>

          <Link href={`/portafolio/${project.id}`}>
            <h3 className="mt-2 font-headline text-3xl sm:text-4xl font-bold leading-[1.1] tracking-[-0.035em] text-white">
              {project.title}
            </h3>
          </Link>

          <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#d3deef]">
            {project.description}
          </p>

          <div
            className="mt-6 border-l-2 pl-4 text-sm leading-relaxed text-[#c6d6ee]"
            style={{ borderColor: theme.accent }}
          >
            <span className="font-semibold" style={{ color: theme.soft }}>
              Problema que resuelve:{' '}
            </span>
            {project.problemSolved}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold text-[#0b1528] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                style={{ backgroundColor: theme.accent }}
              >
                <span>
                  {project.statusTone === 'prototype' ? 'Ver prototipo' : 'Ver demostración'}
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <Link
              href={`/portafolio/${project.id}`}
              className="inline-flex h-11 items-center justify-center gap-1.5 text-sm font-semibold text-[#d6e6ff] transition-colors hover:text-white hover:underline underline-offset-4"
            >
              <span>Más detalles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PortfolioShowcase({ items }: { items: Project[] }) {
  const [tab, setTab] = useState<FilterTab>('soluciones');

  const solutions = items.filter((p) => p.category === 'solucion');
  const demos = items.filter((p) => p.category === 'demo');

  const showSolutions = tab !== 'demos';
  const showDemos = tab !== 'soluciones';

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'soluciones', label: 'Soluciones por Industria', count: solutions.length },
    { id: 'demos', label: 'Demos Web', count: demos.length },
    { id: 'todos', label: 'Ver todo', count: items.length },
  ];

  return (
    <div>
      {/* Clean Filter Switcher */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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

        <p className="inline-flex items-center gap-1.5 text-xs text-[#a9c1e6]">
          <Info className="h-3.5 w-3.5 shrink-0 text-sky-400" />
          <span>Cada proyecto muestra su estado real y el problema concreto que resuelve.</span>
        </p>
      </div>

      {/* Soluciones propias: paneles verticales e inmersivos, cada uno con su color */}
      {showSolutions && (
        <div className="flex flex-col gap-10 sm:gap-14">
          {solutions.map((project, idx) => (
            <SolutionPanel key={project.id} project={project} index={idx} />
          ))}
        </div>
      )}

      {/* Demos web: grilla compacta */}
      {showDemos && (
      <div className={`grid grid-cols-1 gap-7 md:grid-cols-2 ${showSolutions ? 'mt-14' : ''}`}>
        {demos.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-[#2b4570] bg-[#12223f] transition-all duration-300 hover:-translate-y-1 hover:border-[#5b8ae0] hover:shadow-[0_24px_48px_-24px_rgba(3,10,28,0.85)]"
          >
            {/* Clean Browser Preview Frame */}
            <Link
              href={`/portafolio/${project.id}`}
              className="block border-b border-[#263f67] bg-[#0d1a31] p-5"
              title={`Ver detalles de ${project.title}`}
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
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </Link>

            {/* Breathable, Problem-First Card Body */}
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div>
                <StatusBadge label={project.statusLabel} tone={project.statusTone} />
              </div>

              <div className="mt-3.5 text-xs font-semibold tracking-wide text-[#9cc2ff]">
                {project.sector}
              </div>

              <Link href={`/portafolio/${project.id}`}>
                <h3 className="mt-1.5 font-headline text-xl sm:text-2xl font-bold leading-snug tracking-[-0.03em] text-white transition-colors group-hover:text-[#8ab8ff]">
                  {project.title}
                </h3>
              </Link>

              <p className="mt-3 text-sm leading-relaxed text-[#ccd8ec]">
                {project.description}
              </p>

              <div className="mt-5 mb-6 rounded-lg border border-[#243d66] bg-[#0e1c36]/85 px-4 py-3 text-[13px] leading-relaxed text-[#c6d6ee]">
                <span className="font-semibold text-[#9cc2ff]">Problema que resuelve: </span>
                {project.problemSolved}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-[#243d66] pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary/90"
                  >
                    <span>
                      {project.statusTone === 'prototype'
                        ? 'Ver prototipo'
                        : project.category === 'solucion'
                          ? 'Ver demostración'
                          : 'Ver demo'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <Link
                  href={`/portafolio/${project.id}`}
                  className="inline-flex h-10 items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold text-[#a5c7ff] transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  <span>Más detalles</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      )}
    </div>
  );
}
