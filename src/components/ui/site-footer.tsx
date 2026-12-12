import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { companyContact } from '@/lib/data';
import { DiagnosticTrigger } from '@/components/ui/diagnostic-modal';

export default function SiteFooter() {
  return (
    <>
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
              <Link href="/#capacidades" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Qué resolvemos
              </Link>
            </div>

            <div className="flex flex-col gap-2.5">
              <h2 className="font-headline text-sm font-bold text-foreground">Compañía</h2>
              <Link href="/nosotros" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                ADN Nodux
              </Link>
              <Link href="/nosotros#equipo" className="text-xs text-muted-foreground hover:text-primary transition-colors">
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
            <a href="#top" className="font-medium hover:text-primary transition-colors">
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
    </>
  );
}
