import { NextRequest, NextResponse } from 'next/server';

const CONTACT_FOOTER =
  '\n\n📌 *¿Quieres evaluar un proceso en tu negocio? Conversa con el equipo por **[WhatsApp (+51 919 620 888)](https://wa.me/51919620888)**, escribe a **contacto.nodux@gmail.com** o conéctate en **[LinkedIn (@nodux-b2b)](https://www.linkedin.com/company/nodux-b2b)**.*';

const NODUX_SYSTEM_INSTRUCTION = `Eres "Nodux AI", el asistente virtual de Nodux.
Habla en español claro, cercano, profesional y orientado a negocio (evita saturar con jerga técnica innecesaria; solo entra en detalles técnicos si el usuario los pregunta específicamente).

INFORMACIÓN ACTUAL DE NODUX:
- Posicionamiento: Estudio tecnológico B2B en Lima, Perú (operación remota en LATAM y EE.UU.).
- Propuesta de valor: Diseñamos soluciones digitales a medida para mejorar el seguimiento comercial, ordenar datos y automatizar procesos diarios — aprovechando los sistemas que cada empresa ya utiliza (sin obligar a migraciones complejas).
- Modelo de estudio: Partimos de una base tecnológica reutilizable, la adaptamos a cada industria y validamos con uso real antes de escalar el alcance.

QUÉ RESOLVEMOS (4 ÁREAS):
1. Seguimiento comercial y control operativo (consultas, citas, presupuestos, agenda y cotizaciones ágiles conectadas a WhatsApp).
2. Control de datos, documentos y tableros (orden de registros, revisión de comprobantes e indicadores claros en Power BI, Looker o paneles web).
3. Automatización e integración de sistemas (conectar WhatsApp, correo, CRMs y herramientas internas para eliminar tareas repetitivas).
4. Webs corporativas y aplicaciones a medida (landing pages rápidas para captar consultas, SEO y herramientas internas).

SOLUCIONES POR INDUSTRIA (CON ESTADO REAL):
- PUQUIO (Activo · Validación comercial): Seguimiento comercial para clínicas estéticas y centros láser en Lima. Organiza evaluaciones, presupuestos y próximas acciones sin cambiar el software actual — https://puquio-landing.vercel.app/
- Sillón Vivo 2.0 por Nodux (Demo pública · Validación comercial): Diagnóstico de turnos vacíos y recuperación rápida de agenda para clínicas dentales — https://sillon-vivo-v4.vercel.app/
- Nodux Valoriza (Prototipo funcional · ConstruThon 2026): Prototipo de revisión documental para obras (procesa reportes de WhatsApp, audios y comprobantes para detectar inconsistencias o sobrecostos antes de aprobar pagos) — https://ct-037-nodux.vercel.app/

DEMOS WEB INTERACTIVAS:
- Plataforma E-Commerce B2B Nodux — https://nx-e-commerce.vercel.app/
- Nodux Educa (Plataforma LMS) — https://nx-educa.vercel.app/
- Portal Automotriz NX-7 PHEV — https://nx-aut.vercel.app/
- Web Corporativa Institucional — https://nx-web-corp.vercel.app/

RESPALDO VERIFICABLE:
- KiroResQube: 3.er Puesto Nacional entre +60 equipos en el Kiro IAthon (Universidad ESAN y Fundación Romero), plataforma de trazabilidad operativa para ayuda humanitaria.
- Finalistas en reto internacional de optimización logística IEEE / IBM (-27% en costos proyectados).
- Experiencia directa en desarrollo de software seguro y sistemas transaccionales para el entorno bancario.

EQUIPO FUNDADOR:
- Nicolas Johny López Olivas (Founder & CEO): Estrategia de producto, procesos, viabilidad financiera (ROI) y desarrollo comercial B2B. Ingeniería Industrial (UTP) + Business Impact (Harvard Business Publishing).
- Juan Alexander Miranda Quispe (Co-Founder & CTO): Arquitectura de software, desarrollo full-stack y sistemas confiables. Software Engineer en ZyTrust SA (identidad y seguridad bancaria).

CONTACTO:
- WhatsApp: +51 919 620 888 (https://wa.me/51919620888)
- Correo: contacto.nodux@gmail.com
- LinkedIn: https://www.linkedin.com/company/nodux-b2b

REGLA CLAVE: No afirmes que Nodux es "socio AWS". Adapta tu nivel técnico al usuario (claro y directo para dueños de negocio; preciso si preguntan por arquitectura). Al final de cada respuesta, incluye siempre la invitación de contacto.`;

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

function cleanText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function getKnowledgeBaseResponse(query: string): string {
  const q = cleanText(query);

  if (
    q.includes('puquio') ||
    q.includes('sillon') ||
    q.includes('valoriza') ||
    q.includes('clinica') ||
    q.includes('estetica') ||
    q.includes('dental') ||
    q.includes('obra') ||
    q.includes('proyecto') ||
    q.includes('portafolio') ||
    q.includes('demo')
  ) {
    return (
      '**Soluciones por industria de Nodux (con estado real):**\n\n' +
      '• **PUQUIO** *(Activo · Clínicas Estéticas)*: Organiza evaluaciones, presupuestos y seguimiento para convertir más consultas en tratamientos — https://puquio-landing.vercel.app/\n' +
      '• **Sillón Vivo 2.0** *(Demo pública · Clínicas Dentales)*: Detecta pérdidas por turnos vacíos y recupera agenda con una lista de espera rápida — https://sillon-vivo-v4.vercel.app/\n' +
      '• **Nodux Valoriza** *(Prototipo ConstruThon 2026 · Construcción)*: Revisa reportes de obra, audios y comprobantes desde WhatsApp para alertar sobrecostos o inconsistencias — https://ct-037-nodux.vercel.app/\n\n' +
      'Además contamos con 4 demos web interactivas (E-Commerce B2B, Nodux Educa, Portal Automotriz NX-7 y Web Corporativa) en la sección **Soluciones**.' +
      CONTACT_FOOTER
    );
  }

  if (
    q.includes('servicio') ||
    q.includes('solucion') ||
    q.includes('capacidad') ||
    q.includes('hacen') ||
    q.includes('ofrecen') ||
    q.includes('ayudan')
  ) {
    return (
      'En **Nodux** diseñamos herramientas digitales concretas para mejorar tu operación sin reemplazar los sistemas que ya utilizas:\n\n' +
      '1. **Seguimiento comercial y control operativo:** Organiza consultas, citas, presupuestos y atención desde WhatsApp.\n' +
      '2. **Control de datos, documentos y tableros:** Ordena comprobantes, inventarios e indicadores en tableros claros.\n' +
      '3. **Automatización e integración:** Conecta tus canales y herramientas para reducir tareas repetitivas.\n' +
      '4. **Webs corporativas y apps a medida:** Sitios rápidos pensados para celular, SEO y captación de clientes.' +
      CONTACT_FOOTER
    );
  }

  if (
    q.includes('como trabajan') ||
    q.includes('proceso') ||
    q.includes('metodologia') ||
    q.includes('plazo') ||
    q.includes('precio') ||
    q.includes('cotiz') ||
    q.includes('conversar') ||
    q.includes('contacto')
  ) {
    return (
      '**¿Cómo trabajamos en Nodux?**\n\n' +
      '1. **Entendemos tu operación:** Revisamos cómo trabaja hoy tu equipo y dónde se pierden tiempo o ventas.\n' +
      '2. **Definimos un alcance claro:** Acordamos qué se resolverá, plazos y entregables antes de empezar.\n' +
      '3. **Desarrollamos y validamos:** Construimos la solución y la probamos contigo antes de pasar a uso diario.\n' +
      '4. **Medimos y escalamos:** Evaluamos resultados reales para definir siguientes pasos.\n\n' +
      'Los plazos y precios se definen según el alcance de cada proyecto.' +
      CONTACT_FOOTER
    );
  }

  if (
    q.includes('equipo') ||
    q.includes('fundador') ||
    q.includes('quienes') ||
    q.includes('nicolas') ||
    q.includes('juan') ||
    q.includes('ceo') ||
    q.includes('cto')
  ) {
    return (
      '**Equipo Fundador de Nodux:**\n\n' +
      '• **Nicolas Johny López Olivas** (Founder & CEO): Estrategia de producto, análisis de procesos, viabilidad financiera y desarrollo comercial B2B.\n' +
      '• **Juan Alexander Miranda Quispe** (Co-Founder & CTO): Arquitectura de software, desarrollo full-stack y experiencia en sistemas seguros para el entorno bancario (ZyTrust SA).' +
      CONTACT_FOOTER
    );
  }

  if (q.includes('premio') || q.includes('respaldo') || q.includes('kiro') || q.includes('esan')) {
    return (
      '**Respaldo verificable de Nodux:**\n\n' +
      '• **KiroResQube:** 3.er Puesto Nacional entre más de 60 equipos en el Kiro IAthon (Universidad ESAN y Fundación Romero).\n' +
      '• **Optimización logística (IEEE / IBM):** Finalistas con reducción proyectada del 27% en costos operativos.\n' +
      '• **Experiencia en entorno bancario:** Disciplina de seguridad y confiabilidad aplicada a soluciones prácticas para empresas.' +
      CONTACT_FOOTER
    );
  }

  if (q.includes('hola') || q.includes('buenos dias') || q.includes('buenas tardes') || q.includes('saludos')) {
    return (
      '¡Hola! Soy **Nodux AI**, el asistente virtual de Nodux.\n\n' +
      'Puedo orientarte sobre nuestras soluciones (**PUQUIO**, **Sillón Vivo**, **Nodux Valoriza**), cómo ayudamos a ordenar ventas, datos y procesos, o cómo agendar una conversación con el equipo.\n\n' +
      '¿Qué proceso de tu negocio te gustaría mejorar?' +
      CONTACT_FOOTER
    );
  }

  return (
    'En **Nodux** ayudamos a empresas a mejorar su seguimiento comercial, ordenar datos y automatizar procesos con herramientas digitales a medida que se integran a los sistemas que ya utilizan.\n\n' +
    '¿Te gustaría conocer alguna de nuestras soluciones (**PUQUIO**, **Sillón Vivo**, **Nodux Valoriza**) o conversar sobre un proceso puntual de tu negocio?' +
    CONTACT_FOOTER
  );
}

export async function POST(req: NextRequest) {
  try {
    const { messages }: { messages: ChatMessage[] } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'No se recibieron mensajes válidos' }, { status: 400 });
    }

    const lastUserMessage = messages[messages.length - 1]?.content || '';
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey) {
      const models = ['gemini-2.5-flash', 'gemini-1.5-flash', 'gemini-2.0-flash'];

      const contents = messages
        .filter((m) => m.role === 'user' || m.role === 'assistant')
        .map((m) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }],
        }));

      for (const model of models) {
        try {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
              },
              body: JSON.stringify({
                system_instruction: {
                  parts: [{ text: NODUX_SYSTEM_INSTRUCTION }],
                },
                contents,
                generationConfig: {
                  temperature: 0.7,
                  maxOutputTokens: 700,
                },
              }),
            }
          );

          if (res.ok) {
            const data = await res.json();
            let reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (reply) {
              if (!reply.includes('919 620 888') && !reply.includes('contacto.nodux@gmail.com')) {
                reply += CONTACT_FOOTER;
              }
              return NextResponse.json({ reply });
            }
          } else {
            console.warn(`Gemini API model ${model} HTTP status:`, res.status);
          }
        } catch (apiErr) {
          console.warn(`Error calling Gemini model ${model}:`, apiErr);
        }
      }
    }

    const reply = getKnowledgeBaseResponse(lastUserMessage);
    return NextResponse.json({ reply });
  } catch (error: unknown) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      {
        reply:
          'En **Nodux** estamos listos para ayudarte a ordenar tus procesos y soluciones digitales.' +
          CONTACT_FOOTER,
      },
      { status: 200 }
    );
  }
}
