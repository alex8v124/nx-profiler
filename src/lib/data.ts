export interface Project {
  id: number;
  title: string;
  category: 'solucion' | 'demo';
  statusLabel: string;
  statusTone: 'live' | 'prototype' | 'demo';
  sector: string;
  windowLabel: string;
  client: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  technologies: string[];
  architectureHighlights?: string[];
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
  siteUrl: 'https://nx-profiler-nine.vercel.app',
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
    title: 'Acoplamiento en 72h',
    subtitle: 'Integración vía APIs/Webhooks sobre tu ERP, sin migraciones disruptivas',
  },
  {
    icon: 'shield' as const,
    title: 'Grado Bancario & FinOps',
    subtitle: 'Idempotencia transaccional, sanitización PII y arquitectura orientada a ROI',
  },
  {
    icon: 'award' as const,
    title: 'Podio Nacional AWS & Kiro',
    subtitle: '3.er Puesto Nacional entre +60 equipos con KiroResQube (ESAN)',
  },
  {
    icon: 'cpu' as const,
    title: 'Finalistas IEEE IBM Quantum',
    subtitle: 'Solver Q-LNS / QAOA: -27.04% en costos sobre 4,150 variables',
  },
  {
    icon: 'terminal' as const,
    title: 'Nodux Flow · PWA <150 KB',
    subtitle: 'Cotización auditada desde WhatsApp en <10s y RUC/SUNAT <300ms',
  },
  {
    icon: 'database' as const,
    title: 'PhyData AI · IDP & Poka-Yoke',
    subtitle: 'Extracción OCR + LLMs deterministas con Human-in-the-Loop y BI en vivo',
  },
];

export const capabilities: Capability[] = [
  {
    code: '01',
    badge: 'PhyData AI · IDP & ETL',
    icon: 'database',
    title: 'Ingeniería de Datos, IDP & Dashboards Operativos',
    description:
      'Pipelines ETL automatizados, procesamiento inteligente de documentos (IDP con OCR + LLMs deterministas, sanitización PII y compuertas Poka-Yoke) y tableros ejecutivos en tiempo real.',
    highlights: [
      'Ingesta idempotente, modelado dimensional relacional (SQL) y data quality',
      'Extracción estructurada de guías, comprobantes y audios con umbral Human-in-the-Loop',
      'Observabilidad gerencial en Power BI, Looker y dashboards web de baja latencia',
    ],
    tags: ['ETL / SQL', 'IDP · OCR + LLMs', 'Sanitización PII', 'Poka-Yoke Gate', 'Power BI'],
  },
  {
    code: '02',
    badge: 'Orquestación Event-Driven',
    icon: 'workflow',
    title: 'Integración de CRMs, APIs & Automatización con IA',
    description:
      'Arquitectura orientada a eventos y orquestación de webhooks punta a punta conectando canales comerciales, pasarelas de pago, ERPs y agentes LLM con trazabilidad completa.',
    highlights: [
      'Sincronización bidireccional entre GoHighLevel, HubSpot, Kommo, Stripe y tu ERP',
      'Flujos comerciales auditables sobre WhatsApp Cloud API con control de SLA',
      'Orquestación con Amazon Bedrock, Claude, Gemini, OpenAI, n8n y Make',
    ],
    tags: ['Webhooks / REST', 'WhatsApp Cloud API', 'HubSpot / GHL', 'Amazon Bedrock', 'n8n / Make'],
  },
  {
    code: '03',
    badge: 'Nodux Flow & Commercial OS',
    icon: 'terminal',
    title: 'Terminales Transaccionales B2B & Webs de Conversión',
    description:
      'Aplicaciones PWA ultraligeras (<150 KB, Offline-First) y plataformas de captación B2B acopladas en 72h sobre tu operativa para acelerar cierres y proteger el margen piso.',
    highlights: [
      'Pedidos de WhatsApp convertidos en cotizaciones auditadas en <10 segundos',
      'Validación RUC/SUNAT en vivo (<300 ms), control de crédito y reglas de margen',
      'Sistemas verticales de seguimiento comercial y landings B2B optimizadas para SEO/CWV',
    ],
    tags: ['PWA <150 KB', 'Offline-First', 'RUC/SUNAT <300ms', 'Core Web Vitals', 'Margen Piso'],
  },
  {
    code: '04',
    badge: 'Cloud Serverless AWS',
    icon: 'cloud',
    title: 'Backend Robusto, Microservicios & FinOps (AWS)',
    description:
      'APIs REST de alta concurrencia y microservicios serverless diseñados con rigor de core bancario: escalado elástico pago-por-uso, observabilidad y cero sobrecosto por infraestructura ociosa.',
    highlights: [
      'Microservicios en Python (FastAPI), Java (Spring Boot) y Node.js / TypeScript',
      'Despliegue elástico sobre AWS Lambda, API Gateway, DynamoDB, PostgreSQL y Bedrock',
      'Validación estricta de esquemas (OpenAPI/JSON Schema), seguridad y trazabilidad',
    ],
    tags: ['AWS Lambda & Gateway', 'FastAPI / Spring Boot', 'PostgreSQL / DynamoDB', 'FinOps'],
  },
];

export const credentials: Credential[] = [
  {
    metric: '3.er Puesto',
    label: 'PODIO NACIONAL · KIRO RESQUBE',
    title: 'KiroResQube — IAthon AWS & ESAN',
    detail:
      '3.er Puesto Nacional entre +60 equipos y +300 builders presenciales (AWS Entrena Perú / Fundación Romero / ESAN). Plataforma de trazabilidad de ayuda humanitaria sobre Amazon Bedrock (Product Lead + Backend & Cloud).',
    source: 'AWS Entrena Perú · ESAN',
  },
  {
    metric: '-27.04%',
    label: 'OPTIMIZACIÓN COMBINATORIA',
    title: 'Finalistas — IEEE IBM Quantum Hackathon',
    detail:
      'Solver híbrido clásico-cuántico (Q-LNS / QAOA en Qiskit Aer) sobre 4,150 variables logísticas (qap10.mps) logrando +2.94% de gap al óptimo global y S/ 28,000 anuales de ahorro proyectado por nodo.',
    source: 'IBM Quantum · Qiskit Fall Fest',
  },
  {
    metric: '<72h',
    label: 'CORE BANCARIO & FINOPS',
    title: 'Ingeniería Transaccional & Despliegue Modular',
    detail:
      'Experiencia directa en biometría, identidad y core transaccional bancario aplicada a arquitecturas desacopladas llave en mano para empresas B2B y agencias en LATAM y EE.UU.',
    source: 'LATAM & EE.UU. · Remoto',
  },
];

export const methodologySteps: MethodologyStep[] = [
  {
    code: '01',
    phase: 'FASE 01',
    title: 'Auditoría AS-IS & Contexto Físico',
    description:
      'Mapeamos la escena operativa real antes de escribir código: fricción en canales (WhatsApp/ERP), fugas de margen, tiempos muertos y métricas base.',
    timeframe: 'Días 1–3',
  },
  {
    code: '02',
    phase: 'FASE 02',
    title: 'Arquitectura Modular sobre tu ERP',
    description:
      'Definimos contratos API, esquemas de datos y bloques serverless desacoplados que conviven con tu ERP o software actual sin frenar la operación.',
    timeframe: 'Semana 1',
  },
  {
    code: '03',
    phase: 'FASE 03',
    title: 'Despliegue Vivo & Validación',
    description:
      'Cortamos el 80% de sobreingeniería y liberamos flujos auditables en días: entrada real, compuertas de validación y trazabilidad observable en <10 s.',
    timeframe: '72h – 2 sem',
  },
  {
    code: '04',
    phase: 'FASE 04',
    title: 'Observabilidad, ROI & FinOps',
    description:
      'Medimos el delta AS-IS vs. TO-BE en margen protegido, SLA comercial y horas ahorradas para escalar por módulos con retorno verificable.',
    timeframe: 'Continuo',
  },
];

export const studioLoop = [
  {
    step: '01',
    title: 'Core Modular Reutilizable',
    desc: 'Componentes probados de ingesta, validación SUNAT, trazabilidad y mensajería que aceleran cada despliegue.',
  },
  {
    step: '02',
    title: 'Adaptación Vertical por Industria',
    desc: 'Aterrizamos la base técnica a reglas reales de cada sector: salud estética, odontología, construcción o distribución.',
  },
  {
    step: '03',
    title: 'Validación Medible en Campo',
    desc: 'Publicamos demos y pilotos trazables para validar adopción y retorno financiero antes de escalar el alcance.',
  },
];

export const techEcosystem = [
  'AWS Lambda',
  'Amazon Bedrock',
  'API Gateway',
  'Python · FastAPI',
  'Java · Spring Boot',
  'Node.js · TypeScript',
  'React · Next.js · Vite',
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
    title: 'Estudio B2B & brazo técnico',
    desc: 'Construimos soluciones verticales propias y operamos como equipo de ingeniería para empresas y agencias.',
  },
  {
    icon: 'handshake' as const,
    title: 'Transparencia verificable',
    desc: 'Distinguimos siempre entre producto activo, prototipo funcional y demo técnica, con alcances claros.',
  },
];

export const projects: Project[] = [
  // ───────────── SOLUCIONES VERTICALES PROPIAS (ACTIVOS Y PROTOTIPOS) ─────────────
  {
    id: 5,
    title: 'PUQUIO — Seguimiento Comercial Clínico',
    category: 'solucion',
    statusLabel: 'Activo · Validación comercial',
    statusTone: 'live',
    sector: 'Salud Estética & Centros Láser',
    windowLabel: 'PUQUIO // COMMERCIAL OPS',
    client: 'Soluciones Verticales Nodux · Lima',
    description:
      'Sistema de seguimiento comercial para clínicas estéticas y centros láser que organiza evaluaciones, presupuestos y responsables sin reemplazar el software clínico existente. Incluye autodiagnóstico interactivo de 5 KPIs y tablero filtrable de oportunidades.',
    imageUrl: '/images/portfolio/puquio.png',
    imageHint: 'Funnel Ops & Clínicas Estéticas',
    technologies: ['Vite', 'TypeScript', 'Funnel Ops', 'PII-Free Architecture', 'WhatsApp Deep-Link'],
    architectureHighlights: [
      'Autodiagnóstico client-side (5 preguntas) con cálculo de estado en memoria sin persistir datos sensibles (PII-free)',
      'Tablero interactivo de pipeline con filtros por estado (Requiere atención, Pendiente, En curso, Cerrado) y próxima acción obligatoria',
      'Despliegue modular en 30 días acoplado sobre la recepción actual con canales directos vía WhatsApp y correo',
    ],
    problemSolved:
      'Elimina la fuga silenciosa entre evaluación clínica y presupuesto entregado, asignando responsable, fecha límite y trazabilidad real hasta tratamiento iniciado.',
    liveUrl: 'https://puquio-landing.vercel.app/',
  },
  {
    id: 6,
    title: 'Sillón Vivo 2.0 por Nodux',
    category: 'solucion',
    statusLabel: 'Demo pública · Validación comercial',
    statusTone: 'live',
    sector: 'Clínicas Dentales & Salud Privada',
    windowLabel: 'NODUX // SILLÓN VIVO 2.0',
    client: 'Soluciones Verticales Nodux · Perú',
    description:
      'Plataforma de diagnóstico financiero y recuperación de agenda para clínicas odontológicas. Cuantifica pérdidas mensuales por sillones vacíos y presupuestos enfriados, simula tiempos de respuesta en recepción y demuestra la Lista de Espera Relámpago.',
    imageUrl: '/images/portfolio/sillon-vivo.png',
    imageHint: 'Diagnóstico Financiero & Agenda Clínica',
    technologies: ['React', 'Modelado Financiero ROI', 'SLA Monitoring', 'WhatsApp Automation'],
    architectureHighlights: [
      'Calculadora paramétrica de lucro cesante por turnos vacíos y tasa de seguimiento de tratamientos de alto valor',
      'Simulador comparativo en tiempo real de respuesta en recepción y flujo automatizado de Lista de Espera Relámpago',
      'Implementación desacoplada en 3 semanas sobre el software odontológico actual sin migración de historias clínicas',
    ],
    problemSolved:
      'Visibiliza en soles cuánto pierde una clínica cada tarde por cancelaciones y seguimiento tardío, activando recuperación inmediata de espacios libres en agenda.',
    liveUrl: 'https://sillon-vivo-v4.vercel.app/',
  },
  {
    id: 7,
    title: 'Nodux Valoriza — Auditoría de Obra',
    category: 'solucion',
    statusLabel: 'Prototipo funcional · ConstruThon 2026',
    statusTone: 'prototype',
    sector: 'Construcción & Ingeniería AEC',
    windowLabel: 'NODUX // VALORIZA · API v1',
    client: 'ConstruThon 2026 · AECODE',
    description:
      'Motor de auditoría documental multimodal (<5 s) que convierte reportes de obra por WhatsApp, notas de voz y guías de remisión en valorizaciones auditables. Detecta proveedores RUC No Habido, sobrecostos en S/ y activa compuerta Poka-Yoke antes de la aprobación humana.',
    imageUrl: '/images/portfolio/nodux-valoriza.png',
    imageHint: 'IDP Multimodal & Poka-Yoke Gate',
    technologies: ['Next.js', 'REST API v1', 'IDP Multimodal', 'Poka-Yoke Gate', 'Validación SUNAT'],
    architectureHighlights: [
      'Pipeline multimodal (imagen, audio y texto libre) ejecutado contra POST /api/v1/audit con 3 bancos de prueba Zero-Login',
      'Validación determinista contra padrón SUNAT (RUC No Habido) y detección automática de sobrecostos presupuestales (+21.14%)',
      'Compuerta Poka-Yoke con umbral de confianza (<0.85) que bloquea evidencias borrosas y escala a revisión humana (Human-in-the-Loop)',
    ],
    problemSolved:
      'Ataca la informalidad y sobrecostos en obra transformando evidencias dispersas de WhatsApp en decisiones operativas trazables y auditables en segundos.',
    liveUrl: 'https://ct-037-nodux.vercel.app/',
  },

  // ───────────── DEMOS INTERACTIVAS & PORTAFOLIO WEB ─────────────
  {
    id: 1,
    title: 'Plataforma E-Commerce B2B Nodux',
    category: 'demo',
    statusLabel: 'Demo interactiva',
    statusTone: 'demo',
    sector: 'Retail / Logística B2B',
    windowLabel: 'NODUX // STORE',
    client: 'Demo Interna · Nodux',
    description:
      'Tienda y catálogo digital B2B de alto rendimiento para equipamiento logístico y comercial. Incluye sincronización de catálogo, carrito reactivo optimizado y canales de asesoría directa con arquitectura frontend modular.',
    imageUrl: '/images/portfolio/nx-e-commerce.png',
    imageHint: 'E-Commerce & Catálogo B2B',
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'RxJS'],
    problemSolved:
      'Digitalización del canal comercial B2B con experiencia fluida, búsqueda rápida y gestión centralizada de catálogo y pedidos.',
    liveUrl: 'https://nx-e-commerce.vercel.app/',
  },
  {
    id: 2,
    title: 'Nodux Educa — EdTech LMS',
    category: 'demo',
    statusLabel: 'Demo interactiva',
    statusTone: 'demo',
    sector: 'Educación / EdTech',
    windowLabel: 'NODUX // EDUCA',
    client: 'Demo Interna · Sector Educativo',
    description:
      'Plataforma educativa interactiva (LMS) orientada a la gestión de cursos, alumnos y rutas formativas. Interfaz veloz con renderizado moderno optimizado para Core Web Vitals y SEO.',
    imageUrl: '/images/portfolio/nx-educa.png',
    imageHint: 'LMS & Analítica Académica',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    problemSolved:
      'Centralización de contenidos y seguimiento académico en un entorno virtual ligero, eliminando reportes manuales de avance.',
    liveUrl: 'https://nx-educa.vercel.app/',
  },
  {
    id: 3,
    title: 'Portal Automotriz NX-7 PHEV',
    category: 'demo',
    statusLabel: 'Demo interactiva',
    statusTone: 'demo',
    sector: 'Industria Automotriz',
    windowLabel: 'NX // MOTORS',
    client: 'Demo Interna · NODUX Auto',
    description:
      'Experiencia digital inmersiva de alto impacto para la SUV híbrida enchufable NX-7 PHEV. Incluye visualizador interactivo de acabados, ficha técnica estructurada y cotizador dinámico multicanal.',
    imageUrl: '/images/portfolio/nx-aut.png',
    imageHint: 'Showcase & Cotizador Automotriz',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
    problemSolved:
      'Presentación comercial de alta conversión y captación digital de leads cualificados con cotización directa multicanal.',
    liveUrl: 'https://nx-aut.vercel.app/',
  },
  {
    id: 4,
    title: 'Web Corporativa Institucional',
    category: 'demo',
    statusLabel: 'Demo interactiva',
    statusTone: 'demo',
    sector: 'Servicios Corporativos B2B',
    windowLabel: 'NODUX // CORPORATE',
    client: 'Demo Interna · Empresas B2B',
    description:
      'Sitio web corporativo orientado a conversión ejecutiva y presentación clara de áreas de servicio. Estructura semántica SEO, carga rápida y arquitectura responsiva.',
    imageUrl: '/images/portfolio/nx-web-corp.png',
    imageHint: 'Portal Corporativo B2B',
    technologies: ['Angular', 'SCSS', 'TypeScript', 'SEO Semántico'],
    problemSolved:
      'Posicionamiento digital institucional que comunica propuestas de valor complejas con claridad y canales directos de calificación de leads.',
    liveUrl: 'https://nx-web-corp.vercel.app/',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Nicolas Johny López Olivas',
    shortRole: 'Founder & CEO',
    role: 'Estrategia de Producto, Soluciones de IA, Procesos & Viabilidad B2B',
    bio: 'Combina ingeniería de procesos, análisis financiero (ROI/TCO) y discovery comercial B2B para diseñar y validar soluciones operativas y talleres prácticos de IA que los equipos adoptan desde el primer día.',
    highlights: [
      'Ingeniería Industrial (UTP, Tercio Superior) · Programa Business Impact — Harvard Business Publishing',
      'Product Lead en KiroResQube (3.er Puesto Nacional AWS) · Tallerista MVP Scale UTP / ProInnóvate y ponente CONEII 2027',
    ],
    imageUrl: '/images/team/nicolas-linkedin.png',
    specializations: ['Estrategia B2B', 'Procesos & ROI/TCO', 'IA Aplicada', 'Product Discovery'],
    linkedinUrl: 'https://www.linkedin.com/in/nicolas-johny-l%C3%B3pez-olivas-182a71304/',
  },
  {
    id: 2,
    name: 'Juan Alexander Miranda Quispe',
    shortRole: 'Co-Founder & CTO',
    role: 'Arquitectura Full-Stack, Cloud AWS, Sistemas Transaccionales & Biometría',
    bio: 'Dirige la arquitectura tecnológica y gobernanza de software en Nodux. Diseñó Nodux Flow (PWA transaccional), el backend de PhyData AI y microservicios serverless en AWS, con experiencia directa en biometría y core bancario.',
    highlights: [
      'Software Engineer @ ZyTrust SA — Módulos de identidad, biometría y autenticación segura para el sector bancario',
      'Backend & Cloud en KiroResQube (AWS Bedrock) · Arquitecto en Java/Spring Boot, FastAPI, SQL y AWS Serverless',
    ],
    imageUrl: '/images/team/juan-linkedin.png',
    specializations: ['AWS & Microservicios', 'Java / Spring Boot', 'Sistemas Transaccionales', 'SQL & APIs'],
    linkedinUrl: 'https://www.linkedin.com/in/juanalexmiranda/',
  },
];
