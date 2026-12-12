'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MessageCircle,
  MapPin,
  ShieldAlert,
  X,
} from 'lucide-react';
import { companyContact } from '@/lib/data';

interface DiagnosticTriggerProps {
  variant?: 'primary' | 'nav' | 'inverted' | 'footer-link';
  label?: string;
  className?: string;
}

const SECTORS = [
  'Salud estética / Clínicas',
  'Construcción / Ingeniería AEC',
  'Retail / Logística B2B',
  'Agencia / Servicios B2B',
  'Otro sector',
];

export function DiagnosticTrigger({
  variant = 'primary',
  label = 'Agendar Diagnóstico',
  className = '',
}: DiagnosticTriggerProps) {
  const [open, setOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [name, setName] = useState('');
  const [sector, setSector] = useState('');
  const [challenge, setChallenge] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open]);

  const buildBriefMessage = () => {
    const parts = [
      `Hola equipo Nodux${name.trim() ? `, soy ${name.trim()}` : ''}. Me gustaría agendar un diagnóstico técnico.`,
    ];
    if (sector) parts.push(`• Sector: ${sector}`);
    if (challenge.trim()) parts.push(`• Proceso / Reto: ${challenge.trim()}`);
    return parts.join('\n');
  };

  const whatsappHref =
    name.trim() || sector || challenge.trim()
      ? `https://wa.me/51919620888?text=${encodeURIComponent(buildBriefMessage())}`
      : companyContact.whatsappUrl;

  const mailtoHref = `mailto:${companyContact.email}?subject=${encodeURIComponent(
    'Solicitud de Diagnóstico Técnico B2B | Nodux'
  )}&body=${encodeURIComponent(
    name.trim() || sector || challenge.trim()
      ? buildBriefMessage()
      : 'Hola equipo Nodux,\n\nMe gustaría agendar una sesión de diagnóstico técnico.\n\n• Empresa / Sector:\n• Proceso o cuello de botella principal:\n• Disponibilidad horaria:\n'
  )}`;

  const copyTextWithFallback = async (text: string, onDone: () => void) => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        /* ignore */
      }
    }
    onDone();
  };

  const handleCopyEmail = () => {
    copyTextWithFallback(companyContact.email, () => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    });
  };

  const handleCopyBrief = () => {
    copyTextWithFallback(buildBriefMessage(), () => {
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2200);
    });
  };

  const buttonClasses: Record<NonNullable<DiagnosticTriggerProps['variant']>, string> = {
    primary:
      'inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    nav: 'inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    inverted:
      'inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-[#12388d] shadow-md transition-all duration-200 hover:bg-[#e5efff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
    'footer-link':
      'inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 transition-colors',
  };

  const modalContent = open ? (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[#071025]/75 p-4 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nodux-diagnostic-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="relative my-auto w-full max-w-lg rounded-xl border border-border bg-card p-6 sm:p-7 text-card-foreground shadow-2xl">
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar ventana"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
          <span className="h-1.5 w-1.5 rounded-[1px] bg-primary" />
          CONVERSAR CON NODUX
        </div>

        <h2
          id="nodux-diagnostic-title"
          className="mt-2 font-headline text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
        >
          Cuéntanos qué proceso quieres mejorar
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
          Revisamos tu necesidad y te orientamos sobre la mejor solución, sin reemplazar las
          herramientas que tu equipo ya utiliza.
        </p>

        {/* Compact Optional Pre-Qualification Brief (No backend PII storage) */}
        <div className="mt-4 space-y-2.5 rounded-lg border border-border bg-background/70 p-3.5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre / empresa (opcional)"
              aria-label="Nombre o empresa"
              className="h-9 w-full rounded-md border border-border bg-card px-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              aria-label="Sector"
              className="h-9 w-full rounded-md border border-border bg-card px-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
            >
              <option value="">Sector (opcional)</option>
              {SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <textarea
            rows={2}
            maxLength={350}
            value={challenge}
            onChange={(e) => setChallenge(e.target.value)}
            placeholder="Ej. Seguimiento de presupuestos por WhatsApp, auditoría de guías o integración con ERP..."
            aria-label="Proceso o problema a resolver"
            className="w-full resize-none rounded-md border border-border bg-card px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          <p className="flex items-center gap-1.5 text-[10.5px] text-muted-foreground">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span>
              Este formulario no almacena datos en servidor. No incluyas historias clínicas ni datos
              confidenciales.
            </span>
          </p>
        </div>

        {/* Direct Channels */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-stretch gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700"
            >
              <span className="flex items-center gap-2.5">
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span className="text-left">
                  <span className="block leading-tight">Abrir WhatsApp Directo</span>
                  <span className="block text-[11px] font-normal text-emerald-100">
                    {companyContact.phoneDisplay} · Con mensaje preparado
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={handleCopyBrief}
              title="Copiar mensaje preparado"
              aria-live="polite"
              className={`inline-flex items-center justify-center gap-1 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                copiedBrief
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary'
              }`}
            >
              {copiedBrief ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span className="hidden sm:inline">{copiedBrief ? 'Copiado' : 'Mensaje'}</span>
            </button>
          </div>

          <div className="flex items-stretch gap-2">
            <a
              href={mailtoHref}
              className="flex flex-1 items-center justify-between rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span className="truncate text-left">
                  <span className="block text-xs leading-tight">Enviar correo corporativo</span>
                  <span className="block truncate text-[11px] font-normal text-muted-foreground">
                    {companyContact.email}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              title="Copiar correo electrónico"
              aria-live="polite"
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                copiedEmail
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary'
              }`}
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 shrink-0" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          <a
            href={companyContact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-lg border border-border bg-background px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5"
          >
            <span className="flex items-center gap-2.5">
              <Linkedin className="h-4 w-4 shrink-0 text-primary" />
              <span>Conectar en LinkedIn (@nodux-b2b)</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </a>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-border pt-3.5 text-[11.5px] text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{companyContact.location}</span>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${buttonClasses[variant]} ${className}`}
      >
        {variant === 'footer-link' && <Mail className="h-4 w-4 shrink-0" />}
        <span>{label}</span>
        {variant !== 'footer-link' && <ArrowUpRight className="h-4 w-4 shrink-0" />}
      </button>

      {mounted && modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
}
