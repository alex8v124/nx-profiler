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
    default: 'Nodux | Arquitectura Modular, Software Transaccional & Datos B2B',
    template: '%s | Nodux',
  },
  description:
    'Estudio tecnológico B2B en Lima, Perú (operación LATAM y EE.UU.). Infraestructura transaccional, pipelines ETL/IDP (PhyData AI), terminales PWA (Nodux Flow), automatización con IA y Cloud Serverless AWS sin reemplazar tu ERP.',
  keywords: [
    'Nodux',
    'estudio tecnológico B2B Lima Perú',
    'software transaccional B2B',
    'ingeniería de datos ETL Power BI',
    'procesamiento inteligente de documentos IDP OCR LLM',
    'automatización con IA WhatsApp Cloud API',
    'arquitectura serverless AWS Lambda Bedrock',
    'PUQUIO seguimiento comercial clínicas estéticas',
    'Sillón Vivo clínicas dentales',
    'Nodux Valoriza auditoría de obra SUNAT',
    'consultoría TI FinOps Perú LATAM',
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
    title: 'Nodux | Arquitectura Modular, Software Transaccional & Datos B2B',
    description:
      'Soluciones verticales B2B (PUQUIO, Sillón Vivo, Nodux Valoriza), pipelines ETL/IDP, automatización con IA y arquitectura Cloud AWS acoplados sobre tu ERP actual.',
    images: [
      {
        url: '/images/portfolio/puquio.png',
        width: 1440,
        height: 900,
        alt: 'Nodux — Estudio Tecnológico B2B y Soluciones Operativas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nodux | Arquitectura Modular & Software Transaccional B2B',
    description:
      'Infraestructura transaccional B2B, PhyData AI, Nodux Flow, soluciones verticales y Cloud AWS en días sin reemplazar tu ERP.',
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
        'Estudio tecnológico B2B en Lima, Perú especializado en arquitectura modular, software transaccional, ingeniería de datos (ETL/IDP), automatizaciones con IA y Cloud Serverless AWS.',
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
      name: 'Nodux — Servicios y Consultoría de TI B2B',
      url: companyContact.siteUrl,
      provider: { '@id': `${companyContact.siteUrl}/#organization` },
      areaServed: ['PE', 'LATAM', 'US'],
      serviceType: [
        'Ingeniería de Datos y Business Intelligence (ETL/IDP)',
        'Integración de CRMs, APIs y Automatización con IA',
        'Terminales Transaccionales B2B y Aplicaciones PWA',
        'Arquitectura Cloud Serverless AWS y Microservicios',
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
