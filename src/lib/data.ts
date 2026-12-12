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
  /** Gama de color propia de cada solución (se usa en la vitrina vertical). */
  theme?: {
    accent: string;
    soft: string;
    surface: string;
    border: string;
  };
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
  tagline: 'Soluciones digitales para ordenar procesos, impulsar el seguimiento comercial y escalar operaciones empresariales.',
  email: 'contacto.nodux@gmail.com',
  phoneDisplay: '+51 919 620 888',
  whatsappUrl:
    'https://wa.me/51919620888?text=Hola%20equipo%20Nodux%2C%20me%20gustar%C3%ADa%20conversar%20sobre%20c%C3%B3mo%20mejorar%20un%20proceso%20en%20mi%20empresa.',
  whatsappSimpleUrl: 'https://wa.me/51919620888',
  linkedinUrl: 'https://www.linkedin.com/company/nodux-b2b',
  location: 'Lima, Perú · Operación remota en LATAM y EE.UU.',
  founded: '2026',
};

export const heroPillars = [
  {
    icon: 'zap' as const,
    title: 'Tecnología propia y modular',
    subtitle: 'Herramientas diseñadas para resolver cuellos de botella reales',
  },
  {
    icon: 'shield' as const,
    title: 'Sin cambiar tus sistemas',
    subtitle: 'Nos integramos con WhatsApp, Excel y las herramientas que ya usas',
  },
  {
    icon: 'terminal' as const,
    title: 'Soluciones por industria',
    subtitle: 'Clínicas estéticas, odontología, construcción, comercio y servicios',
  },
  {
    icon: 'database' as const,
    title: 'Datos claros para decidir',
    subtitle: 'Visibilidad real sobre seguimiento comercial, documentos e inventario',
  },
  {
    icon: 'award' as const,
    title: '3.er Puesto Nacional ESAN',
    subtitle: 'Reconocimiento nacional con KiroResQube en trazabilidad operativa',
  },
  {
    icon: 'cpu' as const,
    title: 'Alcance y retorno definidos',
    subtitle: 'Entregables claros, sin desarrollos eternos ni complejidad innecesaria',
  },
];

export const capabilities: Capability[] = [
  {
    code: '01',
    badge: 'Comercial & Seguimiento',
    icon: 'terminal',
    title: 'Seguimiento comercial y control operativo',
    description:
      'Ordenamos el manejo de consultas, citas, cotizaciones y clientes para que tu equipo tenga visibilidad clara y ninguna oportunidad se enfríe por falta de seguimiento.',
    highlights: [
      'Pipeline claro con responsable, estado y siguiente acción definida',
      'Agilidad en cotizaciones y atención directa desde canales como WhatsApp',
      'Herramientas ligeras que tu equipo adopta sin reemplazar su software actual',
    ],
    tags: ['Seguimiento comercial', 'Control de agenda', 'Cotización ágil'],
  },
  {
    code: '02',
    badge: 'Datos & Documentos',
    icon: 'database',
    title: 'Control de datos, documentos y tableros',
    description:
      'Transformamos registros manuales, comprobantes y hojas dispersas en información estructurada, confiable y tableros claros para tomar decisiones con números reales.',
    highlights: [
      'Revisión y validación de comprobantes, guías e información operativa',
      'Ordenamiento de inventarios y registros dispersos con trazabilidad',
      'Tableros ejecutivos en tiempo real (Power BI, Looker o paneles web)',
    ],
    tags: ['Control documental', 'Tableros de control', 'Trazabilidad'],
  },
  {
    code: '03',
    badge: 'Automatización & Integración',
    icon: 'workflow',
    title: 'Automatización e integración de sistemas',
    description:
      'Conectamos tus canales de atención, CRM, hojas de cálculo y sistemas internos para reducir tareas repetitivas y evitar errores de copiado manual entre áreas.',
    highlights: [
      'Conexión con WhatsApp, correo, CRMs y sistemas que tu negocio ya usa',
      'Flujos automáticos de alertas, recordatorios y transferencia de datos',
      'Automatizaciones asistidas con IA aplicadas a procesos concretos',
    ],
    tags: ['Integración de sistemas', 'Flujos automáticos', 'IA aplicada'],
  },
  {
    code: '04',
    badge: 'Webs & Software a Medida',
    icon: 'cloud',
    title: 'Webs corporativas y aplicaciones a medida',
    description:
      'Diseñamos sitios web rápidos orientados a captar consultas y aplicaciones web a medida construidas con arquitectura moderna, segura y lista para crecer con tu negocio.',
    highlights: [
      'Landing pages y webs empresariales pensadas para celular y buscadores (SEO)',
      'Portales y herramientas internas a la medida de tu operación diaria',
      'Infraestructura estable y escalable en la nube, con soporte cercano',
    ],
    tags: ['Webs de captación', 'SEO y conversión', 'Software a medida'],
  },
];

export const credentials: Credential[] = [
  {
    metric: '3.er Puesto',
    label: 'RECONOCIMIENTO NACIONAL',
    title: 'KiroResQube — IAthon Nacional (ESAN)',
    detail:
      '3.er Puesto Nacional entre más de 60 equipos en Universidad ESAN (junto a Fundación Romero), diseñando una plataforma de trazabilidad operativa para coordinar ayuda humanitaria en campo.',
    source: 'Universidad ESAN · Perú',
  },
  {
    metric: '-27%',
    label: 'OPTIMIZACIÓN APLICADA',
    title: 'Finalistas — Reto Internacional IEEE / IBM',
    detail:
      'Equipo finalista en optimización logística avanzada, logrando una reducción proyectada del 27% en costos operativos mediante modelado matemático aplicado a decisiones de negocio.',
    source: 'IEEE · IBM Quantum Fall Fest',
  },
  {
    metric: 'Estándar B2B',
    label: 'CONFIABILIDAD Y SEGURIDAD',
    title: 'Experiencia en sistemas de entorno bancario',
    detail:
      'Llevamos la disciplina de seguridad, validación de identidad y alta confiabilidad del sector financiero a herramientas prácticas y accesibles para empresas en crecimiento.',
    source: 'Perú · LATAM y EE.UU.',
  },
];

export const methodologySteps: MethodologyStep[] = [
  {
    code: '01',
    phase: 'PASO 01',
    title: 'Entendemos tu operación',
    description:
      'Revisamos cómo trabaja hoy tu equipo, qué herramientas utilizan y en qué punto exacto se pierden tiempo, ventas o control.',
    timeframe: 'Diagnóstico',
  },
  {
    code: '02',
    phase: 'PASO 02',
    title: 'Definimos un alcance claro',
    description:
      'Acordamos exactamente qué resolverá la solución, qué queda fuera, el plazo y cómo mediremos si funciona en tu negocio.',
    timeframe: 'Propuesta',
  },
  {
    code: '03',
    phase: 'PASO 03',
    title: 'Desarrollamos y validamos',
    description:
      'Construimos la herramienta de forma ágil y la probamos directamente con tu equipo antes de pasar a operación diaria.',
    timeframe: 'Implementación',
  },
  {
    code: '04',
    phase: 'PASO 04',
    title: 'Medimos y escalamos',
    description:
      'Evaluamos el uso real y los resultados obtenidos en ventas, ahorro de horas o control para definir los siguientes módulos.',
    timeframe: 'Evolución',
  },
];

export const studioLoop = [
  {
    step: '01',
    title: 'Base tecnológica reutilizable',
    desc: 'Construimos módulos probados de seguimiento, validación y control para implementar más rápido y con menor riesgo.',
  },
  {
    step: '02',
    title: 'Adaptación por industria',
    desc: 'Ajustamos cada solución al flujo real de cada rubro: clínicas estéticas, odontología, construcción o empresas de servicios.',
  },
  {
    step: '03',
    title: 'Validación con uso real',
    desc: 'Publicamos demos y pilotos medibles para comprobar que el equipo los adopta y que generan retorno antes de escalar.',
  },
];

export const companyValues = [
  {
    icon: 'lightbulb' as const,
    title: 'Tecnología que sí se usa',
    desc: 'No construimos sistemas complejos que nadie adopta; diseñamos herramientas claras que resuelven la operación diaria.',
  },
  {
    icon: 'shield' as const,
    title: 'Confiabilidad y respaldo',
    desc: 'Aplicamos criterios de seguridad, validación y orden de datos desde el primer día de desarrollo.',
  },
  {
    icon: 'award' as const,
    title: 'Foco en impacto real',
    desc: 'Cada proyecto busca un resultado concreto: menos oportunidades perdidas, menos horas manuales y mejor control.',
  },
  {
    icon: 'shuffle' as const,
    title: 'Sin frenar tu negocio',
    desc: 'Nos adaptamos e integramos a los canales y sistemas que ya usas, sin obligarte a migraciones costosas.',
  },
  {
    icon: 'users' as const,
    title: 'Trato directo con fundadores',
    desc: 'Acompañamiento cercano de negocio y tecnología, desde el diagnóstico hasta la puesta en marcha.',
  },
  {
    icon: 'handshake' as const,
    title: 'Transparencia total',
    desc: 'Mostramos el estado real de cada proyecto (activo, prototipo o demo) y acordamos alcances claros antes de empezar.',
  },
];

export const projects: Project[] = [
  // ───────────── SOLUCIONES VERTICALES PROPIAS (ACTIVOS Y PROTOTIPOS) ─────────────
  {
    id: 5,
    title: 'PUQUIO — Seguimiento Comercial',
    category: 'solucion',
    statusLabel: 'Activo · Validación comercial',
    statusTone: 'live',
    sector: 'Clínicas Estéticas y Centros Láser',
    windowLabel: 'PUQUIO · CLÍNICAS ESTÉTICAS',
    client: 'Solución propia de Nodux · Lima',
    description:
      'Ayuda a clínicas estéticas y centros láser a organizar el seguimiento de evaluaciones y presupuestos para convertir más consultas en tratamientos iniciados, sin cambiar el software que ya usan.',
    imageUrl: '/images/portfolio/puquio.png',
    imageHint: 'Seguimiento comercial para clínicas estéticas',
    technologies: ['Aplicación Web', 'Autodiagnóstico interactivo', 'Tablero de seguimiento', 'Integración WhatsApp'],
    architectureHighlights: [
      'Autodiagnóstico rápido de 5 preguntas para detectar fugas de seguimiento sin solicitar datos sensibles de pacientes',
      'Tablero visual de oportunidades con responsable, estado claro y próxima acción definida',
      'Implementación guiada en 30 días acoplada al flujo diario de recepción y WhatsApp',
    ],
    problemSolved:
      'Evita que evaluaciones y presupuestos entregados se enfríen por falta de un siguiente paso claro o un responsable asignado.',
    liveUrl: 'https://puquio-landing.vercel.app/',
    theme: { accent: '#3ecf8e', soft: '#c9f2dd', surface: '#0c2a22', border: '#1f5a45' },
  },
  {
    id: 6,
    title: 'Sillón Vivo 2.0 por Nodux',
    category: 'solucion',
    statusLabel: 'Demo pública · Validación comercial',
    statusTone: 'live',
    sector: 'Clínicas Dentales y Salud Privada',
    windowLabel: 'SILLÓN VIVO 2.0 · ODONTOLOGÍA',
    client: 'Solución propia de Nodux · Perú',
    description:
      'Permite a clínicas dentales detectar cuánto pierden cada mes por turnos vacíos y presupuestos sin seguimiento, integrando una Lista de Espera rápida para recuperar agenda sin cambiar su sistema clínico.',
    imageUrl: '/images/portfolio/sillon-vivo.png',
    imageHint: 'Recuperación de agenda y seguimiento dental',
    technologies: ['Diagnóstico financiero', 'Simulador de recepción', 'Recuperación de agenda', 'WhatsApp'],
    architectureHighlights: [
      'Calculadora interactiva para estimar el impacto económico de sillones vacíos y seguimiento tardío',
      'Demostración en vivo de respuesta en recepción y activación de Lista de Espera Relámpago',
      'Integrable en 3 semanas en paralelo al software odontológico actual de la clínica',
    ],
    problemSolved:
      'Recupera horas muertas por cancelaciones de último minuto y visibiliza tratamientos de alto valor que se enfrían sin seguimiento.',
    liveUrl: 'https://sillon-vivo-v4.vercel.app/',
    theme: { accent: '#f0564f', soft: '#ffd4d1', surface: '#2a1214', border: '#5e2428' },
  },
  {
    id: 7,
    title: 'Nodux Valoriza — Control de Obra',
    category: 'solucion',
    statusLabel: 'Prototipo funcional · ConstruThon 2026',
    statusTone: 'prototype',
    sector: 'Construcción e Ingeniería',
    windowLabel: 'NODUX VALORIZA · CONTROL DE OBRA',
    client: 'Prototipo ConstruThon 2026',
    description:
      'Prototipo de revisión documental para obras: procesa reportes de WhatsApp, notas de voz y comprobantes para alertar proveedores informales, detectar sobrecostos y dejar todo listo para aprobación humana.',
    imageUrl: '/images/portfolio/nodux-valoriza.png',
    imageHint: 'Revisión documental para operaciones de construcción',
    technologies: ['Revisión documental', 'Validación SUNAT', 'Procesamiento de texto y audio', 'Control de aprobaciones'],
    architectureHighlights: [
      'Escenarios interactivos listos para probar sin registro: proveedor no habido, sobrecosto en materiales y documento borroso',
      'Cruce automático de información de comprobantes y alertas claras antes de aprobar pagos',
      'Derivación automática a revisión humana cuando una foto o documento no es legible',
    ],
    problemSolved:
      'Reduce la revisión manual de comprobantes informales en obra y alerta sobrecostos o inconsistencias antes de autorizar un pago.',
    liveUrl: 'https://ct-037-nodux.vercel.app/',
    theme: { accent: '#f5a524', soft: '#ffe7bd', surface: '#2a1f0c', border: '#5e4519' },
  },

  // ───────────── DEMOS INTERACTIVAS & PORTAFOLIO WEB ─────────────
  {
    id: 1,
    title: 'Plataforma E-Commerce B2B Nodux',
    category: 'demo',
    statusLabel: 'Demo interactiva',
    statusTone: 'demo',
    sector: 'Comercio y Logística B2B',
    windowLabel: 'NODUX STORE · E-COMMERCE',
    client: 'Demo interna · Nodux',
    description:
      'Catálogo y tienda digital enfocada en venta B2B rápida y ordenada, integrando búsqueda de soluciones, carrito ágil y contacto directo con asesores comerciales.',
    imageUrl: '/images/portfolio/nx-e-commerce.png',
    imageHint: 'Tienda digital y catálogo B2B',
    technologies: ['Tienda Web', 'Catálogo interactivo', 'Diseño Responsivo', 'WhatsApp'],
    problemSolved:
      'Facilita que clientes comerciales exploren catálogo, disponibilidad y soliciten cotización o compra desde cualquier dispositivo.',
    liveUrl: 'https://nx-e-commerce.vercel.app/',
  },
  {
    id: 2,
    title: 'Nodux Educa — Plataforma LMS',
    category: 'demo',
    statusLabel: 'Demo interactiva',
    statusTone: 'demo',
    sector: 'Educación y Capacitación',
    windowLabel: 'NODUX EDUCA · PLATAFORMA LMS',
    client: 'Demo interna · Sector Educativo',
    description:
      'Entorno virtual ágil para organizar cursos, materiales didácticos y seguimiento de avance de estudiantes en un solo lugar, sin depender de reportes manuales.',
    imageUrl: '/images/portfolio/nx-educa.png',
    imageHint: 'Plataforma de cursos y seguimiento',
    technologies: ['Plataforma Educativa', 'Gestión de Cursos', 'Seguimiento de Avance', 'SEO'],
    problemSolved:
      'Centraliza el material académico y el progreso de los alumnos en una interfaz clara y fácil de usar.',
    liveUrl: 'https://nx-educa.vercel.app/',
  },
  {
    id: 3,
    title: 'Portal Automotriz NX-7 PHEV',
    category: 'demo',
    statusLabel: 'Demo interactiva',
    statusTone: 'demo',
    sector: 'Sector Automotriz',
    windowLabel: 'NX MOTORS · SHOWCASE',
    client: 'Demo interna · NODUX Auto',
    description:
      'Vitrina digital interactiva para explorar acabados, ficha técnica y solicitar cotización directa de un vehículo híbrido desde celular o escritorio.',
    imageUrl: '/images/portfolio/nx-aut.png',
    imageHint: 'Vitrina comercial y cotizador',
    technologies: ['Landing Comercial', 'Galería Interactiva', 'Cotizador Digital', 'Diseño Móvil'],
    problemSolved:
      'Traduce información técnica compleja en una presentación visual clara enfocada en captar interesados calificados.',
    liveUrl: 'https://nx-aut.vercel.app/',
  },
  {
    id: 4,
    title: 'Web Corporativa Institucional',
    category: 'demo',
    statusLabel: 'Demo interactiva',
    statusTone: 'demo',
    sector: 'Servicios Corporativos',
    windowLabel: 'NODUX CORPORATE · WEB B2B',
    client: 'Demo interna · Empresas B2B',
    description:
      'Sitio web corporativo limpio y rápido, diseñado para presentar servicios empresariales con claridad, transmitir confianza y facilitar el contacto comercial.',
    imageUrl: '/images/portfolio/nx-web-corp.png',
    imageHint: 'Sitio institucional B2B',
    technologies: ['Sitio Corporativo', 'Arquitectura Clara', 'SEO', 'Conversión B2B'],
    problemSolved:
      'Construye una presencia digital seria que explica con orden qué ofrece la empresa y guía al visitante directo a conversar.',
    liveUrl: 'https://nx-web-corp.vercel.app/',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Nicolas Johny López Olivas',
    shortRole: 'Founder & CEO',
    role: 'Estrategia de Producto, Procesos y Desarrollo Comercial B2B',
    bio: 'Combina análisis de procesos, viabilidad financiera y estrategia comercial para aterrizar necesidades reales de cada empresa en herramientas digitales prácticas que el equipo adopta desde el primer día.',
    highlights: [
      'Ingeniería Industrial (UTP, Tercio Superior) · Programa Business Impact — Harvard Business Publishing',
      'Product Lead en KiroResQube (3.er Puesto Nacional ESAN) y tallerista de validación de negocios (Scale UTP)',
    ],
    imageUrl: '/images/team/nicolas-linkedin.png',
    specializations: ['Estrategia de producto', 'Procesos y ROI', 'Validación comercial'],
    linkedinUrl: 'https://www.linkedin.com/in/nicolas-johny-l%C3%B3pez-olivas-182a71304/',
  },
  {
    id: 2,
    name: 'Juan Alexander Miranda Quispe',
    shortRole: 'Co-Founder & CTO',
    role: 'Arquitectura de Software, Desarrollo Full-Stack y Sistemas Confiables',
    bio: 'Dirige la arquitectura tecnológica y el desarrollo de las soluciones de Nodux. Aporta rigor de seguridad, estabilidad y escalabilidad adquirido en sistemas transaccionales e identidad para el sector bancario.',
    highlights: [
      'Software Engineer en ZyTrust SA — Desarrollo de sistemas de identidad y autenticación segura para banca',
      'Líder técnico de las plataformas de Nodux y Backend & Cloud en KiroResQube (3.er Puesto Nacional ESAN)',
    ],
    imageUrl: '/images/team/juan-linkedin.png',
    specializations: ['Arquitectura de software', 'Desarrollo Full-Stack', 'Sistemas confiables y Cloud'],
    linkedinUrl: 'https://www.linkedin.com/in/juanalexmiranda/',
  },
];
