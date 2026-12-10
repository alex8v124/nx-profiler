'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import ThemeToggle from '@/components/ui/theme-toggle';
import { DiagnosticTrigger } from '@/components/ui/diagnostic-modal';

const navLinks = [
  { label: 'Capacidades', href: '#capacidades' },
  { label: 'Respaldo', href: '#respaldo' },
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Cronograma', href: '/cronograma' },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1260px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <Link href="/" className="group inline-flex items-center gap-2.5 shrink-0">
          <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-border/80 shadow-xs transition-all duration-200 group-hover:border-primary/50">
            <Image
              src="/images/logo.jpg"
              alt="Nodux"
              fill
              className="object-cover"
              sizes="36px"
              priority
            />
          </div>
          <span className="font-headline text-[26px] font-bold leading-none tracking-[-0.05em] text-foreground">
            Nodux<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="hidden sm:block">
            <DiagnosticTrigger variant="nav" label="Agendar Diagnóstico" />
          </div>

          {/* Mobile Drawer */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 rounded-lg border-border bg-card text-foreground hover:border-primary/40 hover:text-primary"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Abrir menú</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] border-l border-border bg-card p-6">
                <div className="flex items-center gap-2.5 border-b border-border pb-5">
                  <div className="relative h-8 w-8 overflow-hidden rounded-lg border border-border">
                    <Image src="/images/logo.jpg" alt="Nodux" fill className="object-cover" sizes="32px" />
                  </div>
                  <span className="font-headline text-xl font-bold tracking-tight text-foreground">
                    Nodux<span className="text-primary">.</span>
                  </span>
                </div>

                <nav className="mt-6 flex flex-col gap-3.5">
                  {navLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-md px-2 py-1.5 text-base font-medium text-foreground transition-colors hover:bg-primary/5 hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 border-t border-border pt-5 space-y-4">
                  <DiagnosticTrigger variant="primary" label="Agendar Diagnóstico" className="w-full" />
                  <div>
                    <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      Apariencia
                    </p>
                    <ThemeToggle variant="segmented" />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
