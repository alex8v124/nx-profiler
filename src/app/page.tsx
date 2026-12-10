import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarDays,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  ExternalLink,
  Globe2,
  Handshake,
  Layers,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Shuffle,
  Target,
  Terminal,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import {
  capabilities,
  companyContact,
  companyValues,
  credentials,
  heroPillars,
  methodologySteps,
  projects,
  teamMembers,
  techEcosystem,
} from '@/lib/data';
import SiteHeader from '@/components/ui/site-header';
import OperationMap from '@/components/ui/operation-map';
import { DiagnosticTrigger } from '@/components/ui/diagnostic-modal';
import ScrollAnimations from '@/components/ui/scroll-animations';

function PillarIcon({ name }: { name: (typeof heroPillars)[number]['icon'] }) {
  const cls = 'h-5 w-5';
  if (name === 'zap') return <Zap className={cls} />;
  if (name === 'shield') return <ShieldCheck className={cls} />;
  if (name === 'award') return <Award className={cls} />;
  if (name === 'terminal') return <Terminal className={cls} />;
  if (name === 'database') return <Database className={cls} />;
  return <Cpu className={cls} />;
}

function CapabilityIcon({ name }: { name: (typeof capabilities)[number]['icon'] }) {
  const cls = 'h-5 w-5';
  if (name === 'database') return <Database className={cls} />;
  if (name === 'workflow') return <Workflow className={cls} />;
  if (name === 'terminal') return <Terminal className={cls} />;
  return <Cloud className={cls} />;
}

function ValueIcon({ name }: { name: (typeof companyValues)[number]['icon'] }) {
  const cls = 'h-4 w-4';
  if (name === 'lightbulb') return <Lightbulb className={cls} />;
  if (name === 'shield') return <ShieldCheck className={cls} />;
  if (name === 'award') return <Award className={cls} />;
  if (name === 'shuffle') return <Shuffle className={cls} />;
  if (name === 'users') return <Users className={cls} />;
  return <Handshake className={cls} />;
}

function SectionHeading({
  kicker,
  title,
  description,
  inverted = false,
}: {
  kicker: string;
  title: string;
  description: string;
  inverted?: boolean;
}) {
  return (
    <div
      className={`mb-10 border-l-2 pl-4 sm:pl-5 ${
        inverted ? 'border-[#7bb0ff]' : 'border-primary'
      }`}
    >
      <div
        className={`font-mono text-[11px] font-semibold uppercase tracking-[0.13em] ${
          inverted ? 'text-[#9cc2ff]' : 'text-primary'
        }`}
      >
        {kicker}
      </div>
      <h2
        className={`mt-2 font-headline text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.04em] ${
          inverted ? 'text-white' : 'text-foreground'
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-3 max-w-2xl text-sm sm:text-base leading-relaxed ${
          inverted ? 'text-[#c1cfe5]' : 'text-muted-foreground'
        }`}
      >
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <div id="inicio" className="flex min-h-screen flex-col bg-background text-foreground">
      <ScrollAnimations />
      <SiteHeader />

      <main className="flex-grow">
        {/* ──────────────────────── HERO ARQUITECTÓNICO ──────────────────────── */}
        <section className="nodux-hero-grid relative overflow-hidden">
          {/* Subtle Ambient Living Blueprint Glow */}
          <div
            className="nodux-ambient-orb pointer-events-none absolute -top-24 left-[12%] h-[340px] w-[420px] rounded-full bg-primary/[0.08] blur-3xl dark:bg-primary/[0.16]"
            aria-hidden="true"
          />
          <div
            className="nodux-ambient-orb pointer-events-none absolute -bottom-24 right-[8%] h-[300px] w-[380px] rounded-full bg-accent/[0.08] blur-3xl dark:bg-accent/[0.14]"
            style={{ animationDelay: '-4.5s' }}
            aria-hidden="true"
          />

          <div className="mx-auto grid w-full max-w-[1260px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 lg:min-h-[620px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-16">
            {/* Hero Copy with Staggered Entrance Choreography */}
            <div className="relative z-10">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-background/85 blur-xl"
                aria-hidden="true"
              />

              <div className="nodux-hero-enter nodux-delay-1 mb-5 flex items-center gap-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                <span>NODUX</span>
                <span className="h-[1px] w-7 bg-primary" />
                <span>INFRAESTRUCTURA B2B · LATAM &amp; EE.UU.</span>
              </div>

              <div className="nodux-hero-enter nodux-delay-2 inline-flex items-center gap-2 rounded border border-primary/25 bg-card/95 px-3 py-1.5 text-[11.5px] font-semibold text-primary shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Ingeniería Grado Bancario · Cloud AWS · IA Aplicada
              </div>

              <h1 className="nodux-hero-enter nodux-delay-3 mt-5 font-headline text-[38px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.03] tracking-[-0.045em] text-foreground">
                Arquitectura modular y software transaccional{' '}
                <span className="block bg-gradient-to-r from-primary via-sky-500 to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-text-gradient">
                  para operaciones B2B que escalan.
                </span>
              </h1>

              <p className="nodux-hero-enter nodux-delay-4 mt-5 max-w-[520px] text-[15.5px] sm:text-base leading-[1.68] text-muted-foreground">
                Diseñamos infraestructura transaccional B2B, pipelines de datos, automatizaciones
                con IA y arquitectura Cloud (AWS) para empresas y agencias que necesitan eliminar
                cuellos de botella operativos y fugas de margen{' '}
                <strong className="font-semibold text-foreground">
                  sin reemplazar su ERP actual
                </strong>
                .
              </p>

              <div className="nodux-hero-enter nodux-delay-5 mt-7 flex flex-wrap items-center gap-3">
                <DiagnosticTrigger
                  variant="primary"
                  label="Agendar Diagnóstico"
                  className="hover:-translate-y-0.5 active:translate-y-0"
                />
                <Link
                  href="#portafolio"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                >
                  <span>Explorar Portafolio</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="nodux-hero-enter nodux-delay-6 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/70 pt-5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  Sistemas auditables en días, no en meses
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="h-3.5 w-3.5 text-primary" />
                  Lima, Perú · Remoto LATAM &amp; EE.UU.
                </span>
              </div>
            </div>

            {/* Interactive 3D Isometric Operating Map */}
            <div className="w-full">
              <OperationMap />
            </div>
          </div>
        </section>

        {/* ──────────────────────── PILLAR PROOF CONTINUOUS MARQUEE ──────────────────────── */}
        <section
          aria-label="Pilares de respaldo técnico de Nodux"
          className="relative overflow-hidden border-y border-border bg-card"
        >
          {/* Smooth Edge Fades */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-card to-transparent sm:w-24"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-card to-transparent sm:w-24"
            aria-hidden="true"
          />

          <div className="nodux-marquee-track">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-stretch"
              >
                {heroPillars.map((pillar) => (
                  <div
                    key={`${dupIndex}-${pillar.title}`}
                    className="group flex w-[310px] sm:w-[345px] shrink-0 items-center gap-3.5 border-r border-border px-6 py-5 sm:py-6 transition-colors duration-200 hover:bg-primary/[0.03]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                      <PillarIcon name={pillar.icon} />
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-[13.5px] font-bold leading-snug text-foreground">
                        {pillar.title}
                      </strong>
                      <span className="mt-0.5 block text-[11.5px] leading-snug text-muted-foreground">
                        {pillar.subtitle}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ──────────────────────── 01 / CAPACIDADES ──────────────────────── */}
        <section id="capacidades" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="01 / CAPACIDADES"
              title="Cuatro pilares de ingeniería orientados a negocio"
              description="Combinamos ingeniería de grado bancario y biométrico con arquitectura orientada a ROI y FinOps para entregar soluciones modulares listas para producción."
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {capabilities.map((cap, idx) => (
                <article
                  key={cap.code}
                  className={`group flex flex-col rounded-xl border border-border border-t-2 border-t-primary/35 bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-t-primary hover:shadow-[0_18px_40px_-22px_rgba(24,69,138,0.45)] animate-on-scroll stagger-${(idx % 4) + 1}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <CapabilityIcon name={cap.icon} />
                      </span>
                      <span className="inline-flex items-center rounded border border-primary/20 bg-primary/5 px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-wider text-primary">
                        {cap.badge}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold tracking-widest text-muted-foreground">
                      {cap.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-headline text-xl sm:text-2xl font-bold leading-tight tracking-[-0.03em] text-foreground">
                    {cap.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {cap.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-border/70 pt-4 text-[13px] text-foreground/90">
                    {cap.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────────────────── 02 / RESPALDO TÉCNICO ──────────────────────── */}
        <section id="respaldo" className="nodux-band border-y border-border py-16 sm:py-20">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="02 / RESPALDO TÉCNICO"
              title="Resultados auditables en escenarios de alta exigencia"
              description="Experiencia comprobada en core transaccional, optimización algorítmica e inteligencia artificial aplicada sobre infraestructura Cloud."
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {credentials.map((cred, idx) => (
                <article
                  key={cred.title}
                  className={`flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg animate-on-scroll stagger-${idx + 1}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                      {cred.label}
                    </span>
                    <span className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {cred.source}
                    </span>
                  </div>

                  <div className="mt-4 font-headline text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-foreground">
                    {cred.metric}
                  </div>
                  <h3 className="mt-2 font-headline text-lg font-bold leading-snug text-foreground">
                    {cred.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {cred.detail}
                  </p>
                </article>
              ))}
            </div>

            {/* Stack & Ecosystem Strip */}
            <div className="mt-8 rounded-xl border border-border bg-card p-5 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="shrink-0">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-primary">
                    ECOSISTEMA TECNOLÓGICO
                  </span>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Arquitectura sobre estándares abiertos y nube Serverless
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {techEcosystem.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────────────── 03 / PORTAFOLIO (DARK BLUEPRINT BAND) ──────────────────────── */}
        <section id="portafolio" className="nodux-portfolio-band border-b border-[#253e68] py-16 sm:py-20 lg:py-24 text-[#f2f6ff]">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                kicker="03 / PORTAFOLIO"
                title="Soluciones que impactan"
                description="Explora cómo aplicamos arquitectura frontend, ingeniería de software y diseño orientado a conversión en distintos sectores."
                inverted
              />
              <Link
                href="/portafolio"
                className="mb-10 inline-flex shrink-0 items-center gap-1.5 self-start sm:self-end rounded-lg border border-[#35588c] bg-[#163058] px-4 py-2.5 text-xs font-semibold text-[#d6e6ff] transition-colors hover:border-[#6a99e2] hover:bg-[#1e3d6f] hover:text-white"
              >
                <span>Ver catálogo completo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {projects.map((project, idx) => (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-xl border border-[#2b4570] bg-[#12223f] transition-all duration-300 hover:border-[#5b8ae0] hover:shadow-[0_24px_48px_-24px_rgba(3,10,28,0.85)] animate-on-scroll stagger-${(idx % 4) + 1}`}
                >
                  {/* Browser Frame Window Preview with Real Screenshot */}
                  <Link
                    href={`/portafolio/${project.id}`}
                    className="block border-b border-[#263f67] bg-[#0d1a31] p-5 sm:p-6"
                    title={`Ver detalles de ${project.title}`}
                  >
                    <div className="overflow-hidden rounded-lg border border-[#3c5988]/70 bg-[#0b1528] shadow-[0_18px_36px_-14px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.015]">
                      {/* Window Chrome */}
                      <div className="flex h-7 items-center gap-1.5 border-b border-[#294168] bg-[#132544] px-3">
                        <span className="h-2 w-2 rounded-full bg-[#52709e]" />
                        <span className="h-2 w-2 rounded-full bg-[#52709e]" />
                        <span className="h-2 w-2 rounded-full bg-[#52709e]" />
                        <span className="mx-auto pr-7 font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#9eb9e4]">
                          {project.windowLabel}
                        </span>
                      </div>

                      {/* Real Screenshot */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a1426]">
                        <Image
                          src={project.imageUrl}
                          alt={project.title}
                          fill
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#081226]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end justify-end p-3.5">
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-[#0b1932]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                            Ver caso de estudio <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Project Info */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded border border-[#35588c] bg-[#1a365f] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#abc9ff]">
                        {project.sector}
                      </span>
                      <span className="text-xs text-[#95aed6]">{project.client}</span>
                    </div>

                    <Link href={`/portafolio/${project.id}`}>
                      <h3 className="mt-3 font-headline text-2xl font-bold leading-snug tracking-[-0.03em] text-white transition-colors group-hover:text-[#8ab8ff]">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#c1cfe5]">
                      {project.description}
                    </p>

                    <div className="mt-4 rounded-lg border border-[#243d66] bg-[#0e1c36]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[#b7c9e6]">
                      <span className="font-semibold text-[#9cc2ff]">Impacto: </span>
                      {project.problemSolved}
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[#2b4570] bg-[#0d1b33] px-2.5 py-1 text-[11px] font-medium text-[#c1cfe5]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#243d66] pt-4">
                        <Link
                          href={`/portafolio/${project.id}`}
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#3d639e] bg-[#1a3560] px-3.5 text-xs font-semibold text-white transition-colors hover:border-[#6da0f0] hover:bg-primary"
                        >
                          <span>Ver Detalles</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-[#9cc2ff] transition-colors hover:text-white hover:underline underline-offset-4"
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
          </div>
        </section>

        {/* ──────────────────────── 04 / METODOLOGÍA + CRONOGRAMA ──────────────────────── */}
        <section id="metodologia" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="04 / METODOLOGÍA"
              title="Cómo construimos sistemas que sobreviven a la operación"
              description="La mejor ingeniería no es la más compleja, sino la que destraba cuellos de botella reales y defiende cada decisión técnica en ROI medible."
            />

            <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {methodologySteps.map((step, idx) => (
                <li
                  key={step.code}
                  className={`border-t-2 border-primary/30 pt-5 transition-colors hover:border-primary animate-on-scroll stagger-${idx + 1}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded border border-primary/20 bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-bold text-primary">
                      {step.code}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                      {step.timeframe}
                    </span>
                  </div>
                  <h3 className="mt-4 font-headline text-xl font-bold leading-snug tracking-[-0.03em] text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Connected Master Schedule / Cronograma Bar */}
            <div className="mt-10 flex flex-col gap-6 rounded-xl border border-border bg-card p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <CalendarDays className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.13em] text-primary">
                    AGENDA &amp; DESPLIEGUES ACTIVOS
                  </div>
                  <h3 className="mt-0.5 font-headline text-lg font-bold text-foreground">
                    Cronograma Maestro Nodux
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">
                    Sigue en tiempo real nuestras competencias, talleres técnicos, bootcamps y
                    actividades públicas.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 lg:gap-5">
                <div className="hidden xl:flex items-center gap-4 border-r border-border pr-5">
                  {methodologySteps.slice(0, 3).map((step) => (
                    <div key={step.phase} className="border-l border-border pl-3 first:border-l-0 first:pl-0">
                      <span className="block font-mono text-[10px] text-muted-foreground">
                        {step.phase}
                      </span>
                      <strong className="text-xs font-bold text-foreground">
                        {step.timeframe}
                      </strong>
                    </div>
                  ))}
                </div>
                <Link
                  href="/cronograma"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <span>Abrir Cronograma Maestro</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────────────── 05 / NOSOTROS (BENTO GRID) ──────────────────────── */}
        <section id="nosotros" className="nodux-band border-y border-border py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="05 / NOSOTROS"
              title="ADN Nodux"
              description="Ingeniería pragmática, criterio financiero y operación en terreno para empresas que exigen velocidad sin comprometer seguridad."
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Propósito / Misión (Highlighted Blue Card) */}
              <article className="rounded-xl border border-primary/25 bg-primary/[0.06] dark:bg-primary/[0.12] p-6 sm:p-7 lg:col-span-6 animate-on-scroll-left">
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-primary/25 bg-card text-primary">
                  <Target className="h-5 w-5" />
                </span>
                <div className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                  PROPÓSITO OPERATIVO
                </div>
                <h3 className="mt-1.5 font-headline text-2xl font-bold tracking-[-0.03em] text-foreground">
                  Infraestructura auditable sin frenar tu ERP
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                  Entramos directamente a los cuellos de botella de tu operación para ordenar
                  inventarios, automatizar procesos críticos y proteger tu margen con datos en
                  tiempo real. Reemplazamos fricción manual por sistemas ligeros, seguros y
                  acoplados a tus canales existentes.
                </p>
              </article>

              {/* Visión & Alcance */}
              <article className="rounded-xl border border-border bg-card p-6 sm:p-7 lg:col-span-6 animate-on-scroll-right">
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <Layers className="h-5 w-5" />
                </span>
                <div className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                  MODELO DE COLABORACIÓN
                </div>
                <h3 className="mt-1.5 font-headline text-2xl font-bold tracking-[-0.03em] text-foreground">
                  Proyectos llave en mano y brazo técnico B2B
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                  Actuamos como laboratorio de eficiencia operativa y socio de ingeniería para
                  empresas B2B y agencias en <strong className="font-semibold text-foreground">LATAM y EE.UU.</strong>,
                  combinando velocidad de despliegue con arquitectura Cloud Serverless escalable.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {companyContact.location}
                </div>
              </article>

              {/* Full-width Principios / Valores Bento Card */}
              <article className="rounded-xl border border-border bg-card p-6 sm:p-7 lg:col-span-12 animate-on-scroll">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.42fr_1fr] lg:items-start">
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-primary">
                      NUESTROS PRINCIPIOS
                    </span>
                    <h3 className="mt-1.5 font-headline text-2xl font-bold tracking-[-0.03em] text-foreground">
                      Valores de ingeniería y negocio
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Estándares que guían cada arquitectura, integración y entrega con nuestros
                      clientes.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {companyValues.map((val) => (
                      <div
                        key={val.title}
                        className="rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary/40"
                      >
                        <div className="flex items-center gap-2 text-primary">
                          <ValueIcon name={val.icon} />
                          <h4 className="text-[13px] font-bold text-foreground">{val.title}</h4>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          {val.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ──────────────────────── 06 / EQUIPO DIRECTIVO ──────────────────────── */}
        <section id="equipo" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="06 / LIDERAZGO"
              title="Equipo fundador"
              description="Dirección ejecutiva y arquitectura técnica directa: estrategia de procesos y ROI unida a ingeniería transaccional de grado bancario y Cloud AWS."
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {teamMembers.map((member, idx) => (
                <article
                  key={member.id}
                  className={`group flex flex-col rounded-xl border border-border border-t-2 border-t-primary/40 bg-card p-6 sm:p-7 transition-all duration-300 hover:border-t-primary hover:shadow-xl animate-on-scroll stagger-${idx + 1}`}
                >
                  {/* Top Identity Row with 1:1 Crisp Portrait */}
                  <div className="flex flex-col items-start gap-5 border-b border-border/70 pb-5 sm:flex-row sm:items-center">
                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-border bg-muted shadow-md ring-1 ring-primary/15 sm:h-32 sm:w-32">
                      <Image
                        src={member.imageUrl}
                        alt={member.name}
                        fill
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        sizes="128px"
                      />
                    </div>

                    <div className="min-w-0">
                      <span className="inline-flex items-center rounded border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                        {member.shortRole}
                      </span>
                      <h3 className="mt-2 font-headline text-xl sm:text-2xl font-bold leading-snug tracking-[-0.03em] text-foreground">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold leading-snug text-primary/90">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Bio & Verifiable Highlights */}
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>

                  <ul className="mt-4 mb-6 space-y-2 text-[13px] text-foreground/90">
                    {member.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Footer Row: Specializations & LinkedIn */}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {member.specializations.map((spec) => (
                        <span
                          key={spec}
                          className="rounded border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/25 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────────────────── FINAL BLUEPRINT CTA ──────────────────────── */}
        <section className="pb-16 sm:pb-20">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <div className="nodux-blueprint-cta flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#3561bc] p-7 text-white shadow-xl sm:p-10 lg:flex-row lg:items-center lg:p-12">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d3e4ff]">
                  <span className="h-1.5 w-1.5 rounded-[1px] bg-[#9cc2ff]" />
                  DA EL PRIMER PASO · DIAGNÓSTICO B2B
                </div>
                <h2 className="mt-3 font-headline text-3xl sm:text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-white">
                  ¿Listo para eliminar cuellos de botella sin reemplazar tu ERP?
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#e0eaff]">
                  Agenda una sesión técnica de diagnóstico con el equipo fundador y recibe una
                  hoja de ruta modular con impacto cuantificable.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <DiagnosticTrigger variant="inverted" label="Agendar Diagnóstico" />
                <a
                  href={companyContact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ──────────────────────── CORPORATE 4-COLUMN FOOTER ──────────────────────── */}
      <footer className="border-t border-border bg-card pt-12 pb-20 sm:pb-24">
        <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.8fr_0.85fr_1.15fr]">
            {/* Brand Column */}
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <div className="relative h-8 w-8 overflow-hidden rounded-lg border border-border">
                  <Image src="/images/logo.jpg" alt="Nodux" fill className="object-cover" sizes="32px" />
                </div>
                <span className="font-headline text-2xl font-bold leading-none tracking-[-0.05em] text-foreground">
                  Nodux<span className="text-primary">.</span>
                </span>
              </Link>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
                {companyContact.tagline}
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{companyContact.location}</span>
              </p>
            </div>

            {/* Soluciones */}
            <div className="flex flex-col gap-2.5">
              <h2 className="font-headline text-sm font-bold text-foreground">Soluciones</h2>
              <Link href="#capacidades" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Capacidades &amp; PhyData AI
              </Link>
              <Link href="#capacidades" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Nodux Flow &amp; Commercial OS
              </Link>
              <Link href="#respaldo" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Respaldo Técnico
              </Link>
              <Link href="#metodologia" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Metodología FinOps
              </Link>
            </div>

            {/* Compañía */}
            <div className="flex flex-col gap-2.5">
              <h2 className="font-headline text-sm font-bold text-foreground">Compañía</h2>
              <Link href="#nosotros" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                ADN Nodux
              </Link>
              <Link href="#equipo" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Equipo Fundador
              </Link>
              <Link href="/portafolio" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Portafolio Completo
              </Link>
              <Link href="/cronograma" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Cronograma Maestro
              </Link>
            </div>

            {/* Contacto Directo */}
            <div className="flex flex-col gap-2.5">
              <h2 className="font-headline text-sm font-bold text-foreground">Contacto Directo</h2>
              <DiagnosticTrigger
                variant="footer-link"
                label="Solicitar diagnóstico técnico"
                className="text-xs"
              />
              <a
                href={`mailto:${companyContact.email}`}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span>{companyContact.email}</span>
              </a>
              <a
                href={companyContact.whatsappSimpleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span>WhatsApp {companyContact.phoneDisplay}</span>
              </a>
              <a
                href={companyContact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5 shrink-0" />
                <span>LinkedIn · @nodux-b2b</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 border-t border-border py-5 text-[11.5px] text-muted-foreground sm:flex-row">
            <span>
              © {new Date().getFullYear()} Nodux · Servicios y consultoría de TI · Fundada en{' '}
              {companyContact.founded}.
            </span>
            <a href="#inicio" className="font-medium hover:text-primary transition-colors">
              Volver arriba ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Channel */}
      <a
        href={companyContact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-600 px-5 text-xs font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl"
        aria-label="Contactar a Nodux por WhatsApp"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
