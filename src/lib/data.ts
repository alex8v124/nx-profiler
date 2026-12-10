export interface Project {
  id: number;
  title: string;
  sector: string;
  windowLabel: string;
  client: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  technologies: string[];
  problemSolved: string;
  liveUrl?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  shortRole: string;
  role: string;
  subtitle?: string;
  bio: string;
  highlights: string[];
  imageUrl: string;
  specializations: string[];
  linkedinUrl?: string;
}

export interface Capability {
  code: string;
  badge: string;
  icon: 'database' | 'workflow' | 'terminal' | 'cloud';
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface Credential {
  metric: string;
  label: string;
  title: string;
  detail: string;
  source: string;
}

export interface MethodologyStep {
  code: string;
  phase: string;
  title: string;
  description: string;
  timeframe: string;
}

export const companyContact = {
  brand: 'Nodux',
  tagline: 'Arquitectura modular, software transaccional y despliegue ágil para operaciones B2B que escalan.',
  email: 'contacto.nodux@gmail.com',
  phoneDisplay: '+51 919 620 888',
  whatsappUrl:
    'https://wa.me/51919620888?text=Hola%20equipo%20Nodux%2C%20me%20gustar%C3%ADa%20agendar%20un%20diagn%C3%B3stico%20t%C3%A9cnico%20para%20nuestra%20operaci%C3%B3n%20B2B.',
  whatsappSimpleUrl: 'https://wa.me/51919620888',
  linkedinUrl: 'https://www.linkedin.com/company/nodux-b2b',
  location: 'Lima, Perú · Operación remota internacional (LATAM & EE.UU.)',
  founded: '2026',
};

export const heroPillars = [
  {
    icon: 'zap' as const,
    title: 'Despliegue en 72h',
    subtitle: 'Acoplado sobre tu ERP actual, sin migraciones disruptivas',
  },
  {
    icon: 'shield' as const,
    title: 'Grado Bancario & FinOps',
    subtitle: 'Ingeniería transaccional auditable y orientada a ROI',
  },
  {
    icon: 'award' as const,
    title: 'Podio Nacional AWS & Kiro',
    subtitle: '3.er Puesto Nacional entre +60 equipos (ESAN)',
  },
  {
    icon: 'cpu' as const,
    title: 'Finalistas IEEE IBM Quantum',
    subtitle: '-27.04% en costos logísticos sobre 4,150 variables',
  },
  {
    icon: 'terminal' as const,
    title: 'Nodux Flow · PWA <150 KB',
    subtitle: 'Cotizaciones desde WhatsApp en <10s y RUC/SUNAT <300ms',
  },
  {
    icon: 'database' as const,
    title: 'PhyData AI · OCR + LLMs',
    subtitle: 'Pipelines ETL con sanitización PII y BI en tiempo real',
  },
];

export const capabilities: Capability[] = [
  {
    code: '01',
    badge: 'PhyData AI',
    icon: 'database',
    title: 'Ingeniería de Datos, IDP & Dashboards Operativos',
    description:
      'Pipelines ETL automatizados, extracción estructurada de documentos y texto no estructurado (OCR + LLMs deterministas con sanitización PII) y tableros ejecutivos en tiempo real.',
    highlights: [
      'Ingesta limpia y estandarización de datos maestros (SQL / ETL)',
      'Extracción inteligente de comprobantes, guías y documentos con sanitización PII',
      'Tableros gerenciales en vivo en Power BI, Looker y dashboards web a medida',
    ],
    tags: ['ETL Automatizado', 'OCR + LLMs', 'Sanitización PII', 'Power BI / Looker'],
  },
  {
    code: '02',
    badge: 'Orquestación IA & APIs',
    icon: 'workflow',
    title: 'Integración de CRMs, APIs & Automatización con IA',
    description:
      'Orquestación de webhooks y flujos punta a punta conectando tus canales comerciales, pasarelas de pago, ERPs y agentes de IA para eliminar fricción y tareas manuales.',
    highlights: [
      'Conexión directa entre GoHighLevel, HubSpot, Kommo, Stripe y tu ERP',
      'Automatización comercial sobre WhatsApp Cloud API con trazabilidad',
      'Agentes y pipelines con Claude, Gemini, OpenAI, Amazon Bedrock, n8n y Make',
    ],
    tags: ['WhatsApp Cloud API', 'HubSpot / GHL / Kommo', 'Stripe', 'Bedrock / n8n / Make'],
  },
  {
    code: '03',
    badge: 'Nodux Flow & Commercial OS',
    icon: 'terminal',
    title: 'Terminales Transaccionales B2B',
    description:
      'Aplicaciones PWA ultraligeras (<150 KB, Offline-First) acopladas en 72 horas sobre tu sistema actual para acelerar el ciclo comercial sin perder control de margen ni crédito.',
    highlights: [
      'Convierte pedidos de WhatsApp en cotizaciones auditadas en menos de 10 segundos',
      'Validación RUC/SUNAT en vivo (<300 ms) integrada en el flujo de venta',
      'Protección automática de margen piso y control estricto de líneas de crédito',
    ],
    tags: ['PWA <150 KB', 'Offline-First', 'RUC/SUNAT <300ms', 'Control de Margen'],
  },
  {
    code: '04',
    badge: 'Cloud Serverless AWS',
    icon: 'cloud',
    title: 'Backend Robusto & Arquitectura Cloud (AWS)',
    description:
      'Microservicios y APIs REST de alta concurrencia diseñados con estándares de grado bancario y eficiencia FinOps: escalas bajo demanda sin sobrecostos en servidores ociosos.',
    highlights: [
      'APIs de alta concurrencia en Python (FastAPI), Java (Spring Boot) y Node.js',
      'Arquitecturas orientadas a eventos sobre AWS Lambda, API Gateway y Bedrock',
      'Interfaces corporativas en React / TypeScript sobre PostgreSQL y DynamoDB',
    ],
    tags: ['AWS Lambda & Bedrock', 'FastAPI / Spring Boot', 'Node.js / React', 'PostgreSQL / DynamoDB'],
  },
];

export const credentials: Credential[] = [
  {
    metric: '3.er Puesto',
    label: 'PODIO NACIONAL',
    title: 'IAthon AWS & Kiro — Universidad ESAN',
    detail:
      'Entre +60 equipos y +300 builders presenciales (Fundación Romero y AWS Entrena Perú) con KiroRescue sobre Amazon Bedrock para priorización y despacho trazable de emergencias.',
    source: 'AWS Entrena Perú · ESAN',
  },
  {
    metric: '-27.04%',
    label: 'OPTIMIZACIÓN LOGÍSTICA',
    title: 'Finalistas — IEEE IBM Quantum Hackathon',
    detail:
      'Solver híbrido clásico-cuántico (Q-LNS / QAOA en Qiskit) sobre 4,150 variables logísticas con ahorro proyectado de S/ 28,000 anuales por nodo logístico.',
    source: 'IBM Quantum · Qiskit Fall Fest',
  },
  {
    metric: '<72h',
    label: 'GRADO BANCARIO & FINOPS',
    title: 'Core Transaccional & Despliegue Ágil B2B',
    detail:
      'Experiencia directa en core transaccional y biometría financiera aplicada a sistemas auditables llave en mano para empresas B2B y agencias en LATAM y EE.UU.',
    source: 'LATAM & EE.UU. · Remoto',
  },
];

export const methodologySteps: MethodologyStep[] = [
  {
    code: '01',
    phase: 'FASE 01',
    title: 'Contexto Físico y Auditoría',
    description:
      'Auditamos la escena operativa real antes de escribir código: canales existentes, cuellos de botella, mermas y fugas de margen.',
    timeframe: 'Días 1–3',
  },
  {
    code: '02',
    phase: 'FASE 02',
    title: 'Arquitectura Modular sobre tu ERP',
    description:
      'Diseñamos bloques desacoplados (Cloud Serverless, APIs, webhooks y datos maestros) que se acoplan sin reemplazar tu sistema actual.',
    timeframe: 'Semana 1',
  },
  {
    code: '03',
    phase: 'FASE 03',
    title: 'Despliegue Vivo en Producción',
    description:
      'Cortamos el 80% de adorno y liberamos flujos auditables en días, no en meses: entrada real, acción real y resultado observable en <10s.',
    timeframe: '72h – 2 sem',
  },
  {
    code: '04',
    phase: 'FASE 04',
    title: 'ROI Medible & Control FinOps',
    description:
      'Medimos impacto AS-IS vs. TO-BE en margen protegido, horas ahorradas y visibilidad ejecutiva en tiempo real para escalar con control.',
    timeframe: 'Continuo',
  },
];

export const techEcosystem = [
  'AWS Lambda',
  'Amazon Bedrock',
  'API Gateway',
  'Python · FastAPI',
  'Java · Spring Boot',
  'Node.js · TypeScript',
  'React · Next.js',
  'PostgreSQL · DynamoDB',
  'Power BI · Looker',
  'WhatsApp Cloud API',
  'HubSpot · GoHighLevel · Kommo',
  'Stripe · n8n · Make',
];

export const companyValues = [
  {
    icon: 'lightbulb' as const,
    title: 'Rigor técnico pragmático',
    desc: 'La mejor ingeniería no es la más compleja, sino la que sobrevive a la operación real del usuario.',
  },
  {
    icon: 'shield' as const,
    title: 'Estándar de grado bancario',
    desc: 'Sistemas auditables, sanitización PII, validación transaccional y seguridad desde el diseño.',
  },
  {
    icon: 'award' as const,
    title: 'Orientación a ROI & FinOps',
    desc: 'Defendemos cada decisión técnica en margen protegido, costos evitados y eficiencia medible.',
  },
  {
    icon: 'shuffle' as const,
    title: 'Arquitectura modular',
    desc: 'Nos acoplamos sobre tu ERP y canales actuales para entregar valor en días sin frenar tu operación.',
  },
  {
    icon: 'users' as const,
    title: 'Brazo técnico aliado',
    desc: 'Trabajamos hombro a hombro con gerencias B2B y agencias en LATAM y EE.UU.',
  },
  {
    icon: 'handshake' as const,
    title: 'Ética y transparencia',
    desc: 'Entregables verificables, datos confiables y compromisos claros desde el primer día.',
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Plataforma E-Commerce Nodux',
    sector: 'Retail / E-Commerce B2B',
    windowLabel: 'NODUX // STORE',
    client: 'Proyecto Interno / Demo',
    description:
      'Solución integral de comercio electrónico diseñada para alto rendimiento y escalabilidad. Incluye gestión de inventarios, carrito de compras optimizado y pasarela de pagos con arquitectura moderna.',
    imageUrl: '/images/portfolio/nx-e-commerce.png',
    imageHint: 'E-Commerce & Inventario',
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'RxJS'],
    problemSolved:
      'Digitalización del canal de ventas con experiencia fluida y sincronización centralizada entre catálogo comercial e inventario en tiempo real.',
    liveUrl: 'https://nx-e-commerce.vercel.app/',
  },
  {
    id: 2,
    title: 'Nodux Educa — EdTech LMS',
    sector: 'Educación / EdTech',
    windowLabel: 'NODUX // EDUCA',
    client: 'Sector Educativo',
    description:
      'Plataforma educativa interactiva (LMS) orientada a la gestión de cursos, alumnos y material didáctico. Interfaz veloz, intuitiva y optimizada para SEO y rendimiento en la nube.',
    imageUrl: '/images/portfolio/nx-educa.png',
    imageHint: 'LMS & Analítica',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    problemSolved:
      'Centralización de rutas formativas y recursos académicos en un entorno virtual ligero y accesible, eliminando reportes manuales de seguimiento.',
    liveUrl: 'https://nx-educa.vercel.app/',
  },
  {
    id: 3,
    title: 'Portal Automotriz NX-7 PHEV',
    sector: 'Industria Automotriz',
    windowLabel: 'NX // MOTORS',
    client: 'Sector Automotriz / NODUX Auto',
    description:
      'Experiencia digital inmersiva de alto impacto para la SUV híbrida enchufable NODUX NX-7 PHEV. Incluye visualizador de acabados, ficha técnica interactiva y cotizador dinámico multicanal.',
    imageUrl: '/images/portfolio/nx-aut.png',
    imageHint: 'Showcase Automotriz',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
    problemSolved:
      'Presentación comercial de alta conversión y captación digital de leads cualificados con cotización directa e integración multicanal.',
    liveUrl: 'https://nx-aut.vercel.app/',
  },
  {
    id: 4,
    title: 'Web Corporativa Institucional',
    sector: 'Servicios Corporativos B2B',
    windowLabel: 'NODUX // CORPORATE',
    client: 'Empresas B2B',
    description:
      'Sitio web corporativo de autoridad, enfocado en conversión ejecutiva y presentación clara de capacidades empresariales. Arquitectura robusta, carga veloz y diseño 100% responsivo.',
    imageUrl: '/images/portfolio/nx-web-corp.png',
    imageHint: 'Portal Corporativo B2B',
    technologies: ['Angular', 'SCSS', 'TypeScript', 'Responsive Design'],
    problemSolved:
      'Posicionamiento digital institucional que comunica propuestas de valor complejas con claridad ejecutiva y canales directos de calificación de leads.',
    liveUrl: 'https://nx-web-corp.vercel.app/',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Nicolas Johny López Olivas',
    shortRole: 'Founder & CEO',
    role: 'Soluciones de IA, Software Operativo a Medida & Viabilidad B2B',
    bio: 'Combina ingeniería de procesos, análisis financiero (ROI/TCO) y discovery comercial B2B para diseñar e implementar soluciones operativas y talleres prácticos de IA que los equipos adoptan desde el primer día.',
    highlights: [
      'Ingeniería Industrial (UTP, Tercio Superior) · Programa Business Impact — Harvard Business Publishing',
      'Tallerista de validación MVP (Scale UTP / ProInnóvate) y ponente CONEII 2027',
    ],
    imageUrl: '/images/team/nicolas-linkedin.png',
    specializations: ['Estrategia B2B', 'Procesos & ROI/TCO', 'IA Aplicada', 'Discovery Operativo'],
    linkedinUrl: 'https://www.linkedin.com/in/nicolas-johny-l%C3%B3pez-olivas-182a71304/',
  },
  {
    id: 2,
    name: 'Juan Alexander Miranda Quispe',
    shortRole: 'Co-Founder & CTO',
    role: 'Arquitectura Full-Stack, Cloud AWS, Sistemas Transaccionales & Biometría',
    bio: 'Dirige la arquitectura técnica y gobernanza de software en Nodux. Diseñó Nodux Flow (PWA transaccional), el backend de PhyData AI y microservicios serverless en AWS, con experiencia directa en biometría y core bancario.',
    highlights: [
      'Software Engineer @ ZyTrust SA — Módulos de identidad, biometría y autenticación bancaria',
      'Arquitecto de Nodux Flow, PhyData AI y microservicios en Java/Spring Boot & AWS Serverless',
    ],
    imageUrl: '/images/team/juan-linkedin.png',
    specializations: ['AWS & Microservicios', 'Java / Spring Boot', 'Sistemas Transaccionales', 'SQL & APIs'],
    linkedinUrl: 'https://www.linkedin.com/in/juanalexmiranda/',
  },
];
