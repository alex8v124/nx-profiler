export type CompetitionId =
  | 'utp'
  | 'cajathon'
  | 'devfest'
  | 'techy'
  | 'aws-bootcamp'
  | 'ms-foundry'
  | 'construthon';

export type EventKind =
  | 'inicio'
  | 'desarrollo'
  | 'entrega'
  | 'pitch'
  | 'workshop'
  | 'evaluacion'
  | 'fase'
  | 'final';

export type EventMode = 'Virtual' | 'Presencial' | 'Híbrido';

export interface Competition {
  id: CompetitionId;
  name: string;
  shortName: string;
  edition?: string;
  mode: EventMode;
  focus: string;
  description: string;
  prize?: string;
  location?: string;
  color: string;
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
}

export interface ScheduleEvent {
  id: string;
  competition: CompetitionId;
  title: string;
  description: string;
  start: string; // YYYY-MM-DD
  end?: string; // YYYY-MM-DD (rangos)
  time?: string; // texto libre para mostrar
  startTime?: string; // HH:MM (24 h, hora de Lima). Sin esto = todo el día
  endTime?: string; // HH:MM
  mode: EventMode;
  kind: EventKind;
  place?: string;
}

export const competitions: Competition[] = [
  {
    id: 'utp',
    name: 'Hackathon UTP x El Comercio',
    shortName: 'UTP x El Comercio',
    edition: '8.ª Edición',
    mode: 'Virtual',
    focus: 'Software & Producto',
    description:
      'Sprint de desarrollo continuo para construir un MVP funcional, con sustentaciones eliminatorias y gran final por Zoom.',
    color: '#3B82F6',
    start: '2026-11-03',
    end: '2026-11-17',
  },
  {
    id: 'cajathon',
    name: 'Cajathon 2026',
    shortName: 'Cajathon',
    edition: 'Caja Trujillo',
    mode: 'Híbrido',
    focus: 'Innovación Abierta & Microfinanzas',
    description:
      'Convocatoria abierta, fase Discover & Design con 18 equipos y final presencial con Demo Day para el Top 12.',
    prize: 'S/ 8,000 en premios',
    location: 'Trujillo',
    color: '#8B5CF6',
    start: '2026-11-03',
    end: '2026-12-04',
  },
  {
    id: 'devfest',
    name: 'DevFest Callao 2026',
    shortName: 'DevFest Callao',
    edition: '2.ª Edición (GDG Callao)',
    mode: 'Presencial',
    focus: 'Conferencias Tech, Cloud & AI',
    description:
      'Evento anual insignia de Google Developer Groups Callao y Google for Developers con conferencias magistrales, workshops técnicos y networking.',
    location: 'UPC Campus San Miguel',
    color: '#EA4335',
    start: '2026-11-14',
    end: '2026-11-14',
  },
  {
    id: 'techy',
    name: 'Techy Summer Lab 2027',
    shortName: 'Techy Summer Lab',
    edition: 'Sesión Informativa',
    mode: 'Virtual',
    focus: 'Ciencia de Datos & Becas',
    description:
      'Sesión informativa virtual sobre el programa de becas en Ciencia de Datos: requisitos de postulación y proceso de selección.',
    location: 'Google Meet',
    color: '#10B981',
    start: '2026-11-15',
    end: '2026-11-15',
  },
  {
    id: 'aws-bootcamp',
    name: 'Bootcamp Gratuito Fundamentos AWS',
    shortName: 'Bootcamp AWS',
    edition: 'Código Facilito x AWS',
    mode: 'Virtual',
    focus: 'Cloud Computing & Hackathon',
    description:
      'Capacitación 100% gratuita con expertos de AWS en fundamentos de nube (3 semanas, Lun/Mié/Vie) y Hackathon "Despega tu primer proyecto en la nube".',
    prize: 'Certificación y Hackathon',
    location: 'codigofacilito.com',
    color: '#F59E0B',
    start: '2026-11-10',
    end: '2026-12-14',
  },
  {
    id: 'ms-foundry',
    name: 'Microsoft Foundry Day',
    shortName: 'Microsoft Foundry Day',
    edition: 'LEAD UTP x NTT DATA',
    mode: 'Presencial',
    focus: 'Inteligencia Artificial con Microsoft Foundry',
    description:
      'Jornada presencial exclusiva de LEAD UTP y NTT DATA para explorar el desarrollo de soluciones inteligentes con IA y casos reales de la industria.',
    location: 'NTT DATA Bloom (Torre Bloom Tower, Piso 17), Magdalena del Mar',
    color: '#0284C7',
    start: '2026-11-28',
    end: '2026-11-28',
  },
  {
    id: 'construthon',
    name: 'ConstruThon 2026',
    shortName: 'ConstruThon',
    edition: 'AECODE • Hackatón IA AEC',
    mode: 'Virtual',
    focus: 'IA para Arquitectura, Ingeniería y Construcción',
    description:
      'Hackatón abierta 100% online de AECODE para resolver retos reales de la industria AEC con IA. Equipos de 2 a 4 personas compitiendo por premios en efectivo, becas y créditos.',
    prize: 'S/ 1,000 + becas y créditos',
    location: '100% Online (hackaton.aecode.ai)',
    color: '#D946EF',
    start: '2026-11-20',
    end: '2026-12-05',
  },
];

export const scheduleEvents: ScheduleEvent[] = [
  // ───────────── UTP x El Comercio ─────────────
  {
    id: 'utp-induccion',
    competition: 'utp',
    title: 'Charla de inducción y revelación del reto',
    description: 'Presentación oficial del reto vía Zoom (duración aprox. 1 hora).',
    start: '2026-11-03',
    time: '6:00 p. m.',
    startTime: '18:00',
    endTime: '19:00',
    mode: 'Virtual',
    kind: 'inicio',
    place: 'Zoom',
  },
  {
    id: 'utp-arranque',
    competition: 'utp',
    title: 'Arranque oficial del sprint',
    description: 'Inicia el sprint de desarrollo continuo.',
    start: '2026-11-06',
    time: '7:00 p. m.',
    startTime: '19:00',
    endTime: '20:00',
    mode: 'Virtual',
    kind: 'inicio',
  },
  {
    id: 'utp-sprint',
    competition: 'utp',
    title: 'Sprint de construcción del MVP',
    description: 'Desarrollo y construcción del Producto Mínimo Viable.',
    start: '2026-11-07',
    end: '2026-11-08',
    mode: 'Virtual',
    kind: 'desarrollo',
  },
  {
    id: 'utp-entrega',
    competition: 'utp',
    title: 'Entrega: congelamiento de código + video demo',
    description: 'Cierre del sprint, código congelado en GitHub y video demo del MVP.',
    start: '2026-11-08',
    time: '7:00 p. m.',
    startTime: '19:00',
    endTime: '20:00',
    mode: 'Virtual',
    kind: 'entrega',
    place: 'GitHub',
  },
  {
    id: 'utp-slots',
    competition: 'utp',
    title: 'Espera de slots de pitch',
    description: 'La organización asigna los turnos de sustentación.',
    start: '2026-11-09',
    mode: 'Virtual',
    kind: 'evaluacion',
  },
  {
    id: 'utp-pitch',
    competition: 'utp',
    title: 'Sustentaciones eliminatorias (pitch)',
    description: 'Turnos de 5 a 10 min por Zoom desde las 7:00 p. m.',
    start: '2026-11-10',
    end: '2026-11-12',
    time: 'desde 7:00 p. m.',
    startTime: '19:00',
    endTime: '22:00',
    mode: 'Virtual',
    kind: 'pitch',
    place: 'Zoom',
  },
  {
    id: 'utp-deliberacion',
    competition: 'utp',
    title: 'Deliberación del jurado',
    description: 'Sin actividades requeridas para los participantes.',
    start: '2026-11-13',
    end: '2026-11-16',
    mode: 'Virtual',
    kind: 'evaluacion',
  },
  {
    id: 'utp-final',
    competition: 'utp',
    title: 'Gran Final y premiación',
    description: 'Gran final y premiación por Zoom.',
    start: '2026-11-17',
    time: '6:00 p. m.',
    startTime: '18:00',
    endTime: '20:00',
    mode: 'Virtual',
    kind: 'final',
    place: 'Zoom',
  },

  // ───────────── Cajathon ─────────────
  {
    id: 'cj-convocatoria',
    competition: 'cajathon',
    title: 'Convocatoria abierta y registro de postulantes',
    description: 'Postulación 100% virtual. Cierre el domingo 8 de noviembre.',
    start: '2026-11-03',
    end: '2026-11-08',
    mode: 'Virtual',
    kind: 'inicio',
  },
  {
    id: 'cj-seleccion',
    competition: 'cajathon',
    title: 'Selección y conformación de equipos',
    description: 'La organización selecciona y conforma los equipos.',
    start: '2026-11-09',
    end: '2026-11-15',
    mode: 'Virtual',
    kind: 'evaluacion',
  },
  {
    id: 'cj-discover',
    competition: 'cajathon',
    title: 'Fase Discover & Design',
    description: '18 equipos, virtual. Entrega del documento Concept Solution.',
    start: '2026-11-16',
    end: '2026-12-01',
    mode: 'Virtual',
    kind: 'fase',
  },
  {
    id: 'cj-gate',
    competition: 'cajathon',
    title: 'Selection Gate: filtro al Top 12',
    description: 'Filtro clasificatorio hacia el Top 12 de finalistas.',
    start: '2026-12-02',
    mode: 'Virtual',
    kind: 'evaluacion',
  },
  {
    id: 'cj-final',
    competition: 'cajathon',
    title: 'Build & Validate y Demo Day final',
    description: 'Fase presencial en Trujillo.',
    start: '2026-12-03',
    end: '2026-12-04',
    time: '9:00 a. m. – 6:00 p. m.',
    startTime: '09:00',
    endTime: '18:00',
    mode: 'Presencial',
    kind: 'final',
    place: 'Trujillo',
  },

  // ───────────── DevFest Callao 2026 ─────────────
  {
    id: 'devfest-conferencia',
    competition: 'devfest',
    title: 'DevFest Callao 2026 — Segunda Edición',
    description:
      'Jornada completa de tecnología, conferencias y workshops sobre IA, Web, Cloud y Mobile organizado por GDG Callao y Google for Developers.',
    start: '2026-11-14',
    time: '9:30 a. m. – 4:00 p. m.',
    startTime: '09:30',
    endTime: '16:00',
    mode: 'Presencial',
    kind: 'workshop',
    place: 'Universidad Peruana de Ciencias Aplicadas (UPC), Campus San Miguel',
  },

  // ───────────── Techy Summer Lab 2027 ─────────────
  {
    id: 'techy-sesion-informativa',
    competition: 'techy',
    title: 'Sesión Informativa: Becas en Ciencia de Datos',
    description:
      'Explicación del programa Techy Summer Lab 2027, requisitos para postular y detalles del proceso de selección de becas de Techy Data Science School.',
    start: '2026-11-15',
    time: '10:30 a. m. (Hora Perú)',
    startTime: '10:30',
    endTime: '12:00',
    mode: 'Virtual',
    kind: 'workshop',
    place: 'Google Meet',
  },

  // ───────────── Bootcamp Fundamentos AWS ─────────────
  {
    id: 'aws-registros',
    competition: 'aws-bootcamp',
    title: 'Apertura de Registros — Bootcamp Fundamentos AWS',
    description:
      'Apertura de inscripciones gratuitas para el Bootcamp AWS desde cero y Hackathon en Código Facilito (Powered by AWS).',
    start: '2026-11-10',
    mode: 'Virtual',
    kind: 'inicio',
    place: 'codigofacilito.com (https://lnkd.in/ge4mkKxR)',
  },
  {
    id: 'aws-inicio-clases',
    competition: 'aws-bootcamp',
    title: 'Inicio de Clases — Bootcamp Fundamentos AWS',
    description:
      'Arranque de 3 semanas de clases en vivo (Lunes, Miércoles y Viernes) con expertos de AWS en servicios y arquitectura de la nube.',
    start: '2026-11-25',
    time: 'Lun, Mié y Vie (3 semanas)',
    mode: 'Virtual',
    kind: 'desarrollo',
    place: 'Online (Código Facilito)',
  },
  {
    id: 'aws-hackathon',
    competition: 'aws-bootcamp',
    title: 'Hackathon: Despega tu primer proyecto en la nube',
    description:
      'Competencia técnica práctica para implementar soluciones en la nube con el nuevo onboarding simplificado de AWS y mentores.',
    start: '2026-12-11',
    end: '2026-12-14',
    time: '11 al 14 de diciembre',
    mode: 'Virtual',
    kind: 'pitch',
    place: 'Online (AWS x Código Facilito)',
  },

  // ───────────── Microsoft Foundry Day ─────────────
  {
    id: 'ms-foundry-day',
    competition: 'ms-foundry',
    title: 'Microsoft Foundry Day — Soluciones con IA',
    description:
      'Jornada presencial de LEAD UTP y NTT DATA. ¡Registro confirmado! IMPORTANTE: Llevar DNI o carné de extranjería en físico (obligatorio para ingresar) y haber firmado la Declaración Jurada de Participación.',
    start: '2026-11-28',
    time: '9:00 a. m. – 1:00 p. m.',
    startTime: '09:00',
    endTime: '13:00',
    mode: 'Presencial',
    kind: 'workshop',
    place:
      'NTT DATA Bloom (Torre Bloom Tower, Piso 17) • Av. Javier Prado Oeste 2501 / Calle Flora Tristán 310, Magdalena del Mar, Lima',
  },

  // ───────────── ConstruThon (AECODE) ─────────────
  {
    id: 'ct-cierre-postulaciones',
    competition: 'construthon',
    title: 'Cierre de postulaciones al ConstruThon',
    description:
      'Último plazo para registrar equipos (2 a 4 personas o postulación individual) en hackaton.aecode.ai y unirse al grupo oficial de WhatsApp para novedades y enlaces.',
    start: '2026-11-30',
    time: 'hasta 11:59 p. m.',
    startTime: '23:00',
    endTime: '23:59',
    mode: 'Virtual',
    kind: 'inicio',
    place: 'hackaton.aecode.ai • https://aecode.ai/wsp/rumbo-a-la-construthon',
  },
  {
    id: 'ct-sprint',
    competition: 'construthon',
    title: 'Sprint de Construcción: Solución AEC con IA',
    description:
      'Desarrollo intensivo del producto funcional con herramientas de IA (Claude Code, ChatGPT, Cursor, Lovable, Grok, Python) para resolver un reto real de ingeniería o educación digital.',
    start: '2026-12-01',
    end: '2026-12-04',
    mode: 'Virtual',
    kind: 'desarrollo',
    place: 'Online (100% virtual)',
  },
  {
    id: 'ct-demo-day',
    competition: 'construthon',
    title: 'Demo Day en vivo y Evaluación Final',
    description:
      'Presentación en vivo de soluciones ante el jurado calificador y premiación de S/ 1,000 para el equipo ganador, más becas y créditos.',
    start: '2026-12-05',
    time: 'Demo Day 100% online en vivo',
    startTime: '10:00',
    endTime: '17:00',
    mode: 'Virtual',
    kind: 'final',
    place: 'Transmisión online en vivo (Acceso exclusivo por WhatsApp AECODE)',
  },
];

// ───────────── Utilidades de fecha (zona horaria Lima) ─────────────

export function todayInLima(now: Date = new Date()): string {
  return now.toLocaleDateString('en-CA', { timeZone: 'America/Lima' });
}

function toUTC(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function daysBetween(from: string, to: string): number {
  return Math.round((toUTC(to) - toUTC(from)) / 86400000);
}

export type EventStatus = 'upcoming' | 'ongoing' | 'done';

export function getStatus(event: { start: string; end?: string }, today: string): EventStatus {
  const end = event.end ?? event.start;
  if (today < event.start) return 'upcoming';
  if (today > end) return 'done';
  return 'ongoing';
}

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const WEEKDAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export function parseDate(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return { day: String(d).padStart(2, '0'), month: MONTHS[m - 1], year: y, weekday };
}

export function formatShort(date: string): string {
  const { day, month } = parseDate(date);
  return `${day} ${month}`;
}

export function formatRange(start: string, end?: string): string {
  if (!end || end === start) return formatShort(start);
  return `${formatShort(start)} – ${formatShort(end)}`;
}

export function addDays(date: string, n: number): string {
  return new Date(toUTC(date) + n * 86400000).toISOString().slice(0, 10);
}

/** Lunes de la semana a la que pertenece `date`. */
export function startOfWeek(date: string): string {
  const dow = new Date(toUTC(date)).getUTCDay(); // 0 = domingo
  return addDays(date, -((dow + 6) % 7));
}

export function occursOn(event: { start: string; end?: string }, date: string): boolean {
  return date >= event.start && date <= (event.end ?? event.start);
}

export function timeToMinutes(t: string): number {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

export function formatTime12(t: string): string {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'p. m.' : 'a. m.';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function nowMinutesInLima(now: Date = new Date()): number {
  const t = now.toLocaleTimeString('en-GB', { timeZone: 'America/Lima', hour: '2-digit', minute: '2-digit', hour12: false });
  return timeToMinutes(t);
}
