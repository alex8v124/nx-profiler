import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Chatbot from '@/components/ui/chatbot';
import { ThemeProvider } from '@/components/theme-provider';
import { companyContact } from '@/lib/data';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });

export const metadata: Metadata = {
  metadataBase: new URL(companyContact.siteUrl),
  title: {
    default: 'Nodux | Soluciones digitales para operaciones empresariales',
    template: '%s | Nodux',
  },
  description:
    'Estudio tecnológico B2B en Lima, Perú. Diseñamos soluciones digitales a medida para mejorar el seguimiento comercial, ordenar datos y automatizar procesos empresariales sin reemplazar tus sistemas actuales.',
  keywords: [
    'Nodux',
    'soluciones digitales para empresas Perú',
    'estudio tecnológico B2B Lima',
    'seguimiento comercial para clínicas',
    'PUQUIO clínicas estéticas Lima',
    'Sillón Vivo clínicas dentales',
    'Nodux Valoriza control documental obra',
    'automatización de procesos empresariales',
    'tableros de control y análisis de datos',
    'desarrollo web corporativo B2B Perú',
  ],
  authors: [
    { name: 'Nicolas Johny López Olivas' },
    { name: 'Juan Alexander Miranda Quispe' },
  ],
  creator: 'Nodux',
  publisher: 'Nodux',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    url: companyContact.siteUrl,
    siteName: 'Nodux',
    title: 'Nodux | Soluciones digitales para operaciones empresariales',
    description:
      'Herramientas digitales a medida para seguimiento comercial, control de datos y automatización de procesos en empresas de Perú y LATAM. Conoce PUQUIO, Sillón Vivo y Nodux Valoriza.',
    images: [
      {
        url: '/images/portfolio/puquio.png',
        width: 1440,
        height: 900,
        alt: 'Nodux — Soluciones digitales para operaciones empresariales',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nodux | Soluciones digitales para operaciones empresariales',
    description:
      'Estudio tecnológico B2B en Lima, Perú. Soluciones digitales por industria, automatización de procesos, datos y webs de captación.',
    images: ['/images/portfolio/puquio.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${companyContact.siteUrl}/#organization`,
      name: 'Nodux',
      url: companyContact.siteUrl,
      logo: `${companyContact.siteUrl}/images/logo.jpg`,
      description:
        'Estudio tecnológico B2B en Lima, Perú que desarrolla soluciones digitales especializadas para mejorar procesos comerciales, control de datos y operación diaria de empresas.',
      foundingDate: '2026',
      email: companyContact.email,
      telephone: companyContact.phoneDisplay,
      sameAs: [companyContact.linkedinUrl],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lima',
        addressCountry: 'PE',
      },
      founder: [
        {
          '@type': 'Person',
          name: 'Nicolas Johny López Olivas',
          jobTitle: 'Founder & CEO',
          sameAs: 'https://www.linkedin.com/in/nicolas-johny-l%C3%B3pez-olivas-182a71304/',
        },
        {
          '@type': 'Person',
          name: 'Juan Alexander Miranda Quispe',
          jobTitle: 'Co-Founder & CTO',
          sameAs: 'https://www.linkedin.com/in/juanalexmiranda/',
        },
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${companyContact.siteUrl}/#service`,
      name: 'Nodux — Soluciones Digitales y Consultoría Tecnológica B2B',
      url: companyContact.siteUrl,
      provider: { '@id': `${companyContact.siteUrl}/#organization` },
      areaServed: ['PE', 'LATAM', 'US'],
      serviceType: [
        'Seguimiento Comercial y Control Operativo',
        'Control de Datos, Documentos y Tableros de Gestión',
        'Automatización e Integración de Procesos Empresariales',
        'Desarrollo Web Corporativo y Aplicaciones a Medida',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${companyContact.siteUrl}/#website`,
      url: companyContact.siteUrl,
      name: 'Nodux',
      inLanguage: 'es-PE',
      publisher: { '@id': `${companyContact.siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-PE" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-body antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Chatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
