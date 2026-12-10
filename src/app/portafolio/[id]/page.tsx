import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, User, Tag, CheckCircle2 } from 'lucide-react';
import { projects } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import ThemeToggle from '@/components/ui/theme-toggle';
import { DiagnosticTrigger } from '@/components/ui/diagnostic-modal';

export default async function ProjectPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const project = projects.find((p) => p.id.toString() === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] w-full max-w-[1260px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/portafolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al Portafolio</span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden sm:block">
              <DiagnosticTrigger variant="nav" label="Agendar Diagnóstico" />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1260px] flex-grow px-5 py-12 sm:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-7">
            <div>
              <span className="inline-flex items-center rounded border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                {project.sector}
              </span>
              <h1 className="mt-3 font-headline text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-foreground">
                {project.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="mb-1 flex items-center gap-2 text-muted-foreground">
                  <User className="h-4 w-4 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Cliente</span>
                </div>
                <p className="font-headline text-base font-bold text-foreground">{project.client}</p>
              </div>
              <div>
                <div className="mb-1 flex items-center gap-2 text-muted-foreground">
                  <Tag className="h-4 w-4 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Categoría</span>
                </div>
                <p className="font-headline text-base font-bold text-foreground">{project.imageHint}</p>
              </div>
            </div>

            <Separator />

            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 font-headline text-lg font-bold text-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>Problema Resuelto &amp; Impacto</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {project.problemSolved}
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Stack Tecnológico
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.liveUrl && (
              <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:items-center">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                >
                  <span>Visitar Sitio en Vivo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <DiagnosticTrigger variant="footer-link" label="Solicitar solución similar" className="px-2" />
              </div>
            )}
          </div>

          <div className="lg:mt-2">
            <div className="sticky top-24 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
              <div className="flex h-8 items-center gap-1.5 border-b border-border bg-muted/70 px-3.5">
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
                <span className="mx-auto pr-8 font-mono text-[10px] font-semibold tracking-[0.14em] text-muted-foreground">
                  {project.windowLabel}
                </span>
              </div>
              <div className="group relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#0b1932]/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-primary"
                  >
                    <span>Abrir demo en vivo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-card py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Nodux · Servicios y consultoría de TI.
      </footer>
    </div>
  );
}
