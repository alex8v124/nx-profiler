import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '@/lib/data';
import ThemeToggle from '@/components/ui/theme-toggle';
import { DiagnosticTrigger } from '@/components/ui/diagnostic-modal';

export const metadata: Metadata = {
  title: 'Soluciones y Portafolio B2B',
  description:
    'Explora las soluciones verticales propias de Nodux (PUQUIO, Sillón Vivo 2.0, Nodux Valoriza) y nuestras plataformas web demostrativas con estado operativo transparente.',
  alternates: {
    canonical: '/portafolio',
  },
};

function StatusChip({ label, tone }: { label: string; tone: 'live' | 'prototype' | 'demo' }) {
  const styles = {
    live: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    prototype: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    demo: 'border-primary/25 bg-primary/10 text-primary',
  };
  const dot = {
    live: 'bg-emerald-500',
    prototype: 'bg-amber-500',
    demo: 'bg-primary',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${styles[tone]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot[tone]}`} />
      {label}
    </span>
  );
}

export default function PortfolioPage() {
  const solutions = projects.filter((p) => p.category === 'solucion');
  const demos = projects.filter((p) => p.category === 'demo');

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] w-full max-w-[1260px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al Inicio</span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden sm:block">
              <DiagnosticTrigger variant="nav" label="Agendar Diagnóstico" />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1260px] flex-grow px-5 py-14 sm:px-8 md:py-20">
        <div className="mb-12 border-l-2 border-primary pl-5">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.13em] text-primary">
            CATÁLOGO TÉCNICO · SOLUCIONES QUE IMPACTAN
          </div>
          <h1 className="mt-2 font-headline text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-foreground">
            Soluciones Verticales &amp; Portafolio
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Separamos con claridad nuestras soluciones verticales activas y prototipos funcionales de
            las plataformas demostrativas desarrolladas por el equipo.
          </p>
        </div>

        {/* Soluciones Verticales */}
        <section className="mb-16">
          <h2 className="mb-6 font-headline text-2xl font-bold tracking-tight text-foreground">
            Soluciones Verticales &amp; Prototipos ({solutions.length})
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {solutions.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
              >
                <Link
                  href={`/portafolio/${project.id}`}
                  className="block border-b border-border bg-muted/60 p-4"
                  title={`Ver ficha técnica de ${project.title}`}
                >
                  <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5">
                    <div className="flex h-6 items-center gap-1.5 border-b border-border bg-muted/80 px-3">
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      <span className="mx-auto pr-7 font-mono text-[9px] font-semibold tracking-[0.13em] text-muted-foreground">
                        {project.windowLabel}
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </div>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusChip label={project.statusLabel} tone={project.statusTone} />
                  </div>
                  <span className="mt-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-primary">
                    {project.sector}
                  </span>
                  <Link href={`/portafolio/${project.id}`}>
                    <h3 className="mt-1 font-headline text-xl font-bold tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border bg-background px-2 py-0.5 text-[10.5px] font-medium text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
                        >
                          <span>Explorar en vivo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <Link
                        href={`/portafolio/${project.id}`}
                        className="inline-flex h-9 items-center justify-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4"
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
        </section>

        {/* Demos & Portafolio Web */}
        <section>
          <h2 className="mb-6 font-headline text-2xl font-bold tracking-tight text-foreground">
            Demos Interactivas &amp; Portafolio Web ({demos.length})
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {demos.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
              >
                <Link
                  href={`/portafolio/${project.id}`}
                  className="block border-b border-border bg-muted/60 p-5"
                  title={`Ver detalles de ${project.title}`}
                >
                  <div className="overflow-hidden rounded-lg border border-border bg-card shadow-md transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="flex h-7 items-center gap-1.5 border-b border-border bg-muted/80 px-3">
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      <span className="mx-auto pr-7 font-mono text-[9.5px] font-semibold tracking-[0.13em] text-muted-foreground">
                        {project.windowLabel}
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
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

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusChip label={project.statusLabel} tone={project.statusTone} />
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {project.sector}
                    </span>
                  </div>

                  <Link href={`/portafolio/${project.id}`}>
                    <h3 className="mt-3 font-headline text-2xl font-bold tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary">
                      {project.title}
                    </h3>
                  </Link>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                      <Link
                        href={`/portafolio/${project.id}`}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
                      >
                        <span>Ver Detalles</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          <span>Demo en vivo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Nodux · Servicios y consultoría de TI.
      </footer>
    </div>
  );
}
