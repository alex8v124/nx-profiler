import type { Metadata } from 'next';
import Image from 'next/image';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Handshake,
  Layers,
  Lightbulb,
  Linkedin,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Shuffle,
  Target,
  Users,
} from 'lucide-react';
import { companyContact, companyValues, teamMembers } from '@/lib/data';
import SiteHeader from '@/components/ui/site-header';
import SiteFooter from '@/components/ui/site-footer';
import SectionHeading from '@/components/ui/section-heading';
import { DiagnosticTrigger } from '@/components/ui/diagnostic-modal';
import ScrollAnimations from '@/components/ui/scroll-animations';

export const metadata: Metadata = {
  title: 'Nosotros · Quiénes somos y nuestro equipo',
  description:
    'Conoce el ADN de Nodux, nuestros principios y al equipo fundador que une estrategia comercial e ingeniería de software para empresas B2B en Perú, LATAM y EE.UU.',
  alternates: { canonical: '/nosotros' },
};

function ValueIcon({ name }: { name: (typeof companyValues)[number]['icon'] }) {
  const cls = 'h-4 w-4';
  if (name === 'lightbulb') return <Lightbulb className={cls} />;
  if (name === 'shield') return <ShieldCheck className={cls} />;
  if (name === 'award') return <Award className={cls} />;
  if (name === 'shuffle') return <Shuffle className={cls} />;
  if (name === 'users') return <Users className={cls} />;
  return <Handshake className={cls} />;
}

export default function NosotrosPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-background text-foreground">
      <ScrollAnimations />
      <SiteHeader />

      <main className="flex-grow">
        {/* ──────────────────────── 01 / ADN NODUX ──────────────────────── */}
        <section id="nosotros" className="nodux-band border-b border-border py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="01 / QUIÉNES SOMOS"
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

        {/* ──────────────────────── 02 / EQUIPO FUNDADOR ──────────────────────── */}
        <section id="equipo" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
            <SectionHeading
              kicker="02 / CONOCE A NUESTRO EQUIPO"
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
        <section className="pt-4 pb-16 sm:pb-20">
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

      <SiteFooter />
    </div>
  );
}
