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
  studioLoop,
  teamMembers,
} from '@/lib/data';
import SiteHeader from '@/components/ui/site-header';
import OperationMap from '@/components/ui/operation-map';
import PortfolioShowcase from '@/components/ui/portfolio-showcase';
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

          <div className="mx-auto grid w-full max-w-[1260px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 lg:min-h-[630px] lg:grid-cols-[1fr_1fr] lg:gap-12 lg:py-16">
            {/* Hero Copy — Clear Business Value + SEO-Ready H1 */}
            <div className="relative z-10">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-background/85 blur-xl"
                aria-hidden="true"
              />

              <div className="nodux-hero-enter nodux-delay-1 mb-5 flex items-center gap-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                <span>ESTUDIO TECNOLÓGICO B2B</span>
                <span className="h-[1px] w-7 bg-primary" />
                <span>LIMA, PERÚ · LATAM</span>
              </div>

              <div className="nodux-hero-enter nodux-delay-2 inline-flex items-center gap-2 rounded border border-primary/25 bg-card/95 px-3 py-1.5 text-[11.5px] font-semibold text-primary shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Tecnología propia · Soluciones por industria · Alcance definido
              </div>

              <h1 className="nodux-hero-enter nodux-delay-3 mt-5 font-headline text-[40px] sm:text-[52px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.045em] text-foreground">
                Soluciones digitales para{' '}
                <span className="block bg-gradient-to-r from-primary via-sky-500 to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-text-gradient">
                  ordenar y escalar tu operación.
                </span>
              </h1>

              <p className="nodux-hero-enter nodux-delay-4 mt-5 max-w-[530px] text-[15.5px] sm:text-[17px] leading-[1.68] text-muted-foreground">
                Diseñamos herramientas digitales a medida para mejorar el seguimiento comercial,
                ordenar tus datos y automatizar procesos diarios —{' '}
                <strong className="font-semibold text-foreground">
                  aprovechando los sistemas que tu empresa ya utiliza
                </strong>
                .
              </p>

              <div className="nodux-hero-enter nodux-delay-5 mt-8 flex flex-wrap items-center gap-3">
                <DiagnosticTrigger
                  variant="primary"
                  label="Conversar con Nodux"
                  className="hover:-translate-y-0.5 active:translate-y-0"
                />
                <Link
                  href="#portafolio"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                >
                  <span>Explorar Soluciones</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="nodux-hero-enter nodux-delay-6 mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/70 pt-5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  Implementaciones ágiles con alcance claro
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="h-3.5 w-3.5 text-primary" />
                  Lima, Perú · Operación remota LATAM y EE.UU.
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
          aria-label="Beneficios clave de Nodux"
          className="relative overflow-hidden border-y border-border bg-card"
        >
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
              kicker="01 / QUÉ RESOLVEMOS"
              title="Tecnología aplicada a la operación diaria de tu empresa"
              description="Combinamos análisis de procesos y desarrollo de software para destrabar los puntos donde hoy se pierden oportunidades, horas manuales o control."
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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

                  <ul className="mt-5 space-y-2.5 border-t border-border/70 pt-4 text-[13.5px] text-foreground/90">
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

        {/* ──────────────────────── 02 / RESPALDO ──────────────────────── */}
        <section id="respaldo" className="nodux-band border-y border-border py-16 sm:py-20">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="02 / RESPALDO"
              title="Resultados validados en escenarios reales y alta exigencia"
              description="Combinamos reconocimiento nacional en innovación aplicada, rigor analítico y experiencia directa construyendo software confiable."
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {credentials.map((cred, idx) => (
                <article
                  key={cred.title}
                  className={`flex flex-col rounded-xl border border-border bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg animate-on-scroll stagger-${idx + 1}`}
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
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {cred.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────────────────── 03 / SOLUCIONES & PORTAFOLIO (DARK BLUEPRINT BAND) ──────────────────────── */}
        <section id="portafolio" className="nodux-portfolio-band border-b border-[#253e68] py-16 sm:py-20 lg:py-24 text-[#f2f6ff]">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                kicker="03 / SOLUCIONES Y PORTAFOLIO"
                title="Soluciones que impactan"
                description="Herramientas creadas para resolver problemas concretos por industria, junto a nuestras demos web. Cada proyecto muestra su estado real para que sepas qué puedes probar hoy."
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

            <PortfolioShowcase items={projects} />
          </div>
        </section>

        {/* ──────────────────────── 04 / METODOLOGÍA + MODELO ESTUDIO + CRONOGRAMA ──────────────────────── */}
        <section id="metodologia" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="04 / CÓMO TRABAJAMOS"
              title="Del problema a una implementación verificable"
              description="Operamos como estudio tecnológico B2B: partimos de una base modular probada, la adaptamos a tu industria y avanzamos con entregas claras."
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

            {/* Compact B2B Studio Loop */}
            <div className="mt-10 rounded-xl border border-primary/20 bg-primary/[0.04] dark:bg-primary/[0.08] p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-primary">
                  EL MODELO NODUX · ESTUDIO TECNOLÓGICO B2B
                </span>
                <span className="text-xs text-muted-foreground">
                  Los plazos, precios y entregables se definen según cada proyecto
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {studioLoop.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-primary">{item.step}</span>
                      <h4 className="font-headline text-sm font-bold text-foreground">{item.title}</h4>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Connected Master Schedule / Cronograma Bar */}
            <div className="mt-6 flex flex-col gap-6 rounded-xl border border-border bg-card p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <CalendarDays className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.13em] text-primary">
                    AGENDA Y ACTIVIDADES
                  </div>
                  <h3 className="mt-0.5 font-headline text-lg font-bold text-foreground">
                    Cronograma Maestro Nodux
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">
                    Sigue en tiempo real nuestras participaciones, talleres prácticos y hitos
                    públicos del equipo.
                  </p>
                </div>
              </div>

              <Link
                href="/cronograma"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <span>Abrir Cronograma Maestro</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ──────────────────────── 05 / NOSOTROS (BENTO GRID) ──────────────────────── */}
        <section id="nosotros" className="nodux-band border-y border-border py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="05 / NOSOTROS"
              title="ADN Nodux"
              description="Unimos criterio de negocio y desarrollo de software para crear herramientas claras, adoptables y útiles desde el primer día."
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <article className="rounded-xl border border-primary/25 bg-primary/[0.06] dark:bg-primary/[0.12] p-6 sm:p-7 lg:col-span-6 animate-on-scroll-left">
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-primary/25 bg-card text-primary">
                  <Target className="h-5 w-5" />
                </span>
                <div className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                  PROPÓSITO
                </div>
                <h3 className="mt-1.5 font-headline text-2xl font-bold tracking-[-0.03em] text-foreground">
                  Herramientas concretas que tu equipo sí adopta
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                  La mayoría de empresas no necesita un sistema gigante de seis meses para dejar de
                  perder horas y ventas en WhatsApp o Excel. Necesita soluciones enfocadas que
                  ordenen el trabajo diario y den control real sin frenar la operación.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-6 sm:p-7 lg:col-span-6 animate-on-scroll-right">
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <Layers className="h-5 w-5" />
                </span>
                <div className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                  ALCANCE
                </div>
                <h3 className="mt-1.5 font-headline text-2xl font-bold tracking-[-0.03em] text-foreground">
                  Soluciones propias y proyectos a medida
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                  Construimos productos especializados para industrias con fricción real y
                  acompañamos a empresas B2B y agencias en{' '}
                  <strong className="font-semibold text-foreground">Perú, LATAM y EE.UU.</strong>{' '}
                  como socio técnico cercano.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {companyContact.location}
                </div>
              </article>

              <article className="rounded-xl border border-border bg-card p-6 sm:p-7 lg:col-span-12 animate-on-scroll">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.42fr_1fr] lg:items-start">
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-primary">
                      NUESTROS PRINCIPIOS
                    </span>
                    <h3 className="mt-1.5 font-headline text-2xl font-bold tracking-[-0.03em] text-foreground">
                      Cómo pensamos y construimos
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Principios claros que guían cada conversación, propuesta y despliegue con
                      nuestros clientes.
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

        {/* ──────────────────────── 06 / EQUIPO FUNDADOR ──────────────────────── */}
        <section id="equipo" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="06 / LIDERAZGO"
              title="Negocio y tecnología, desde el equipo fundador"
              description="Acompañamiento directo de ambos co-fundadores: estrategia comercial y de procesos junto a ingeniería de software confiable."
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {teamMembers.map((member, idx) => (
                <article
                  key={member.id}
                  className={`group flex flex-col rounded-xl border border-border border-t-2 border-t-primary/40 bg-card p-6 sm:p-7 transition-all duration-300 hover:border-t-primary hover:shadow-xl animate-on-scroll stagger-${idx + 1}`}
                >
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
                  DA EL PRIMER PASO
                </div>
                <h2 className="mt-3 font-headline text-3xl sm:text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-white">
                  ¿Qué proceso de tu empresa quieres ordenar primero?
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#e0eaff]">
                  Conversa directamente con el equipo de Nodux para evaluar si podemos ayudarte o si
                  alguna de nuestras soluciones ya encaja con tu operación.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <DiagnosticTrigger variant="inverted" label="Conversar con Nodux" />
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
          <div className="grid grid-cols-1 gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.85fr_0.85fr_1.15fr]">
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

            <div className="flex flex-col gap-2.5">
              <h2 className="font-headline text-sm font-bold text-foreground">Soluciones</h2>
              <a
                href="https://puquio-landing.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                PUQUIO · Clínicas Estéticas
              </a>
              <a
                href="https://sillon-vivo-v4.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                Sillón Vivo 2.0 · Odontología
              </a>
              <a
                href="https://ct-037-nodux.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                Nodux Valoriza · Control de Obra
              </a>
              <Link href="#capacidades" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Qué resolvemos
              </Link>
            </div>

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

            <div className="flex flex-col gap-2.5">
              <h2 className="font-headline text-sm font-bold text-foreground">Contacto Directo</h2>
              <DiagnosticTrigger
                variant="footer-link"
                label="Conversar sobre un proyecto"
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
              © {new Date().getFullYear()} Nodux · Estudio tecnológico B2B · Lima, Perú.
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
