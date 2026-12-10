import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '@/lib/data';
import ThemeToggle from '@/components/ui/theme-toggle';
import { DiagnosticTrigger } from '@/components/ui/diagnostic-modal';

export default function PortfolioPage() {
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
            PORTAFOLIO · SOLUCIONES QUE IMPACTAN
          </div>
          <h1 className="mt-2 font-headline text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-foreground">
            Nuestro Portafolio
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground leading-relaxed">
            Soluciones web, comercio electrónico, plataformas educativas y portales B2B diseñados
            para alto rendimiento, claridad ejecutiva y escalabilidad.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-xl"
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
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-primary">
                    {project.sector}
                  </span>
                  <span className="text-xs text-muted-foreground">{project.client}</span>
                </div>

                <Link href={`/portafolio/${project.id}`}>
                  <h2 className="mt-3 font-headline text-2xl font-bold tracking-[-0.03em] text-foreground transition-colors group-hover:text-primary">
                    {project.title}
                  </h2>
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
      </main>

      <footer className="border-t border-border bg-card py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Nodux · Servicios y consultoría de TI.
      </footer>
    </div>
  );
}
