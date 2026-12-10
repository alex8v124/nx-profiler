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
  X,
} from 'lucide-react';
import { companyContact } from '@/lib/data';

interface DiagnosticTriggerProps {
  variant?: 'primary' | 'nav' | 'inverted' | 'footer-link';
  label?: string;
  className?: string;
}

const mailtoHref = `mailto:${companyContact.email}?subject=${encodeURIComponent(
  'Solicitud de Diagnóstico Técnico B2B | Nodux'
)}&body=${encodeURIComponent(
  'Hola equipo Nodux,\n\nMe gustaría agendar una sesión de diagnóstico técnico.\n\n• Empresa / Agencia:\n• Reto principal (ERP, datos, automatización, terminal B2B):\n• Disponibilidad horaria:\n'
)}`;

export function DiagnosticTrigger({
  variant = 'primary',
  label = 'Agendar Diagnóstico',
  className = '',
}: DiagnosticTriggerProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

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

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(companyContact.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = companyContact.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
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
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#071025]/75 p-4 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nodux-diagnostic-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="relative w-full max-w-lg rounded-xl border border-border bg-card p-6 sm:p-7 text-card-foreground shadow-2xl">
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
          DIAGNÓSTICO TÉCNICO B2B
        </div>

        <h2
          id="nodux-diagnostic-title"
          className="mt-2 font-headline text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
        >
          Conversemos sobre tu operación
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Evaluamos tu arquitectura actual, cuellos de botella operativos y retorno proyectado
          (AS-IS vs. TO-BE) sin reemplazar tu ERP. Respuesta directa del equipo fundador.
        </p>

        <div className="mt-6 space-y-3">
          <a
            href={companyContact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700"
          >
            <span className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span className="text-left">
                <span className="block leading-tight">Escribir por WhatsApp Directo</span>
                <span className="block text-xs font-normal text-emerald-100">
                  {companyContact.phoneDisplay} · Respuesta ágil
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </a>

          <div className="flex items-stretch gap-2">
            <a
              href={mailtoHref}
              className="flex flex-1 items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span className="truncate text-left">
                  <span className="block leading-tight">Enviar correo corporativo</span>
                  <span className="block truncate text-xs font-normal text-muted-foreground">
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
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                copied
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary'
              }`}
            >
              {copied ? (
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
            className="flex w-full items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5"
          >
            <span className="flex items-center gap-3">
              <Linkedin className="h-4 w-4 shrink-0 text-primary" />
              <span>Conectar en LinkedIn (@nodux-b2b)</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </a>
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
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
