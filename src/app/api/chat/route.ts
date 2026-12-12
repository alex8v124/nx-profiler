import { NextRequest, NextResponse } from 'next/server';

const CONTACT_FOOTER =
  '\n\n📌 *Para agendar un diagnóstico técnico o evaluar tu arquitectura sin reemplazar tu ERP, contáctanos por **[WhatsApp (+51 919 620 888)](https://wa.me/51919620888)**, escríbenos a **contacto.nodux@gmail.com** o visítanos en **[LinkedIn (@nodux-b2b)](https://www.linkedin.com/company/nodux-b2b)**.*';

const NODUX_SYSTEM_INSTRUCTION = `Eres "Nodux AI", el consultor técnico virtual y asistente oficial de Nodux.
Tu objetivo es responder de manera clara, precisa, ejecutiva y convincente sobre las capacidades de Nodux, su respaldo técnico, arquitectura, servicios, equipo y proyectos B2B.

INFORMACIÓN INSTITUCIONAL ACTUALIZADA DE NODUX (ALINEADA A LINKEDIN):
- Lema / Tagline: "Arquitectura modular, software transaccional y despliegue ágil para operaciones B2B que escalan."
- Propuesta de valor: Diseñamos infraestructura transaccional B2B, pipelines de datos, automatizaciones con IA y arquitectura Cloud (AWS) para empresas y agencias que necesitan eliminar cuellos de botella operativos y fugas de margen sin reemplazar su ERP actual.
- Diferencial: Combinamos ingeniería de grado bancario y biométrico con arquitectura orientada a negocio (ROI/FinOps), entregando sistemas auditables listos para producción en días, no en meses.
- Alcance y Ubicación: Proyectos llave en mano y brazo técnico especializado para empresas B2B y agencias en LATAM y EE.UU. (Lima, Perú · Operación remota internacional).

NUESTRAS 4 CAPACIDADES PRINCIPALES:
1. Ingeniería de Datos, IDP & Dashboards Operativos (PhyData AI): Pipelines ETL automatizados, extracción estructurada de documentos y texto no estructurado (OCR + LLMs deterministas con sanitización PII) y tableros ejecutivos en tiempo real (Power BI, Looker y dashboards web a medida).
2. Integración de CRMs, APIs & Automatización con IA: Orquestación de webhooks y flujos punta a punta conectando CRMs (GoHighLevel, HubSpot, Kommo), pasarelas de pago (Stripe), WhatsApp Cloud API, ERPs y modelos LLM (Claude, Gemini, OpenAI, Amazon Bedrock, n8n y Make).
3. Terminales Transaccionales B2B (Nodux Flow & Commercial OS): Aplicaciones PWA ultraligeras (<150 KB, Offline-First) acopladas en 72h sobre el sistema actual para convertir pedidos de WhatsApp en cotizaciones auditadas en <10s, validar RUC/SUNAT en vivo (<300ms), proteger margen piso y controlar crédito.
4. Backend Robusto & Cloud Serverless (AWS): Microservicios y APIs REST de alta concurrencia en Python (FastAPI), Java (Spring Boot), Node.js, TypeScript, React y PostgreSQL/DynamoDB sobre AWS (Lambda, Bedrock, API Gateway).

RESPALDO TÉCNICO Y LOGROS VERIFICABLES:
- Podio Nacional (3.er Puesto Nacional) en IAthon AWS & Kiro (Universidad ESAN, Fundación Romero y AWS Entrena Perú, entre +60 equipos y +300 builders presenciales) con KiroResQube sobre Amazon Bedrock (Nicolás como Product Lead y Alexander en Backend & Cloud).
- Finalistas en IEEE IBM Quantum Hackathon (Qiskit Fall Fest): solver híbrido clásico-cuántico (Q-LNS / QAOA) optimizando 4,150 variables logísticas con -27.04% en costos proyectados (ahorro estimado de S/ 28,000 anuales por nodo logístico).
- Experiencia directa en core transaccional y biometría financiera de grado bancario.

EQUIPO FUNDADOR:
- Nicolas Johny López Olivas (Founder & CEO): Estrategia B2B, soluciones de IA aplicada, software operativo a medida, análisis financiero (ROI/TCO), talleres prácticos B2B y formación en Ingeniería Industrial + Harvard Business Publishing (Business Impact).
- Juan Alexander Miranda Quispe (Co-Founder & CTO): Software Engineer @ ZyTrust SA (biometría y core bancario), arquitecto de Nodux Flow y PhyData AI, Java/Spring Boot, AWS Serverless, microservicios y sistemas transaccionales.
*(Para implementaciones mayores o especializadas, Nodux opera además con su red de partners de ingeniería.)*

SOLUCIONES VERTICALES PROPIAS (CON ESTADO REAL):
- PUQUIO (Activo · Validación comercial): Seguimiento comercial para clínicas estéticas y centros láser en Lima, autodiagnóstico PII-free de 5 KPIs y tablero de oportunidades — https://puquio-landing.vercel.app/
- Sillón Vivo 2.0 por Nodux (Demo pública · Validación comercial): Diagnóstico financiero de sillones vacíos y recuperación de agenda para clínicas dentales — https://sillon-vivo-v4.vercel.app/
- Nodux Valoriza (Prototipo funcional · ConstruThon 2026): Auditoría documental multimodal (<5 s) en obra vía WhatsApp/audio/imagen, validación SUNAT (RUC No Habido) y compuerta Poka-Yoke Human-in-the-Loop — https://ct-037-nodux.vercel.app/

PORTAFOLIO — DEMOS INTERACTIVAS:
- Plataforma E-Commerce B2B Nodux (Angular, TypeScript, Tailwind CSS, RxJS) — https://nx-e-commerce.vercel.app/
- Nodux Educa - EdTech LMS (Next.js, React, TypeScript, Tailwind CSS) — https://nx-educa.vercel.app/
- Portal Automotriz NX-7 PHEV (JavaScript, HTML5, CSS3) — https://nx-aut.vercel.app/
- Web Corporativa Institucional (Angular, SCSS, TypeScript) — https://nx-web-corp.vercel.app/

CONTACTO:
- WhatsApp: +51 919 620 888 (https://wa.me/51919620888)
- Correo: contacto.nodux@gmail.com
- LinkedIn: https://www.linkedin.com/company/nodux-b2b

REGLA CLAVE: Al final de cada respuesta, incluye siempre una invitación breve y profesional para agendar diagnóstico técnico vía WhatsApp (+51 919 620 888), contacto.nodux@gmail.com o LinkedIn.`;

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
    q.includes('phydata') ||
    q.includes('dato') ||
    q.includes('bi') ||
    q.includes('power bi') ||
    q.includes('looker') ||
    q.includes('etl') ||
    q.includes('ocr') ||
    q.includes('idp') ||
    q.includes('dashboard')
  ) {
    return (
      '**Ingeniería de Datos, IDP & Dashboards Operativos (PhyData AI):**\n\n' +
      'Convertimos documentos y fuentes dispersas en inteligencia ejecutiva auditable:\n' +
      '• **Pipelines ETL automatizados:** Limpieza, estandarización e ingesta continua desde tus ERPs y bases relacionales.\n' +
      '• **IDP (OCR + LLMs deterministas):** Extracción estructurada de documentos y texto no estructurado con **sanitización PII**.\n' +
      '• **Tableros en tiempo real:** Dashboards gerenciales en **Power BI, Looker** y paneles web a medida.' +
      CONTACT_FOOTER
    );
  }

  if (
    q.includes('nodux flow') ||
    q.includes('commercial os') ||
    q.includes('terminal') ||
    q.includes('pwa') ||
    q.includes('sunat') ||
    q.includes('ruc') ||
    q.includes('whatsapp') ||
    q.includes('margen')
  ) {
    return (
      '**Terminales Transaccionales B2B (Nodux Flow & Commercial OS):**\n\n' +
      'Aplicaciones **PWA ultraligeras (<150 KB, Offline-First)** acopladas en **72 horas** sobre tu ERP o sistema actual:\n' +
      '• Convierte pedidos de WhatsApp en cotizaciones auditadas en **<10 segundos**.\n' +
      '• Validación **RUC / SUNAT en vivo (<300 ms)** integrada en el flujo comercial.\n' +
      '• Protección automática de **margen piso** y control estricto de líneas de crédito.' +
      CONTACT_FOOTER
    );
  }

  if (
    q.includes('premio') ||
    q.includes('respaldo') ||
    q.includes('logro') ||
    q.includes('aws') ||
    q.includes('quantum') ||
    q.includes('hackathon') ||
    q.includes('iathon') ||
    q.includes('esan') ||
    q.includes('serverless')
  ) {
    return (
      '**Respaldo Técnico & Arquitectura Cloud de Nodux:**\n\n' +
      '• **Podio Nacional (3.er Puesto)** en **IAthon AWS & Kiro (ESAN)** entre +60 equipos y +300 builders presenciales (con Amazon Bedrock).\n' +
      '• **Finalistas en IEEE IBM Quantum Hackathon:** Optimización híbrida clásico-cuántica de 4,150 variables logísticas con **-27.04% en costos proyectados**.\n' +
      '• **Ingeniería de grado bancario y biometría financiera** aplicada a microservicios y AWS Serverless (Lambda, Bedrock, API Gateway, FastAPI, Spring Boot, Node.js, PostgreSQL/DynamoDB).' +
      CONTACT_FOOTER
    );
  }

  if (
    q.includes('servicio') ||
    q.includes('capacidad') ||
    q.includes('hacen') ||
    q.includes('ofrecen') ||
    q.includes('solucion') ||
    q.includes('crm') ||
    q.includes('automatiz')
  ) {
    return (
      'En **Nodux** entregamos sistemas auditables en días sin reemplazar tu ERP actual mediante **4 capacidades clave**:\n\n' +
      '1. **Ingeniería de Datos, IDP & Dashboards (PhyData AI):** ETL automatizado, OCR + LLMs con sanitización PII y tableros en Power BI / Looker.\n' +
      '2. **Integración de CRMs, APIs & IA:** GoHighLevel, HubSpot, Kommo, Stripe, WhatsApp Cloud API, ERPs y agentes LLM (Claude, Gemini, OpenAI, Bedrock, n8n, Make).\n' +
      '3. **Terminales Transaccionales B2B (Nodux Flow & Commercial OS):** PWAs <150 KB Offline-First acopladas en 72h con cotización en <10s y validación RUC/SUNAT <300ms.\n' +
      '4. **Backend Robusto & Cloud Serverless (AWS):** FastAPI, Spring Boot, Node.js, React y PostgreSQL/DynamoDB sobre AWS.' +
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
      '• **Nicolas Johny López Olivas** (Founder & CEO): Estrategia B2B, soluciones de IA aplicada, software operativo a medida, análisis financiero (ROI/TCO) y talleres prácticos B2B.\n' +
      '• **Juan Alexander Miranda Quispe** (Co-Founder & CTO): Arquitectura full-stack, sistemas transaccionales y biometría bancaria (ZyTrust), creador de Nodux Flow y PhyData AI, Java/Spring Boot y AWS Serverless.\n\n' +
      'Para despliegues de mayor escala, acompañamos los proyectos junto a nuestra red de partners de ingeniería.' +
      CONTACT_FOOTER
    );
  }

  if (
    q.includes('proyecto') ||
    q.includes('portafolio') ||
    q.includes('puquio') ||
    q.includes('sillon') ||
    q.includes('valoriza') ||
    q.includes('clinica') ||
    q.includes('obra') ||
    q.includes('construccion') ||
    q.includes('cliente') ||
    q.includes('caso') ||
    q.includes('demo')
  ) {
    return (
      '**Soluciones Verticales Propias & Portafolio de Nodux:**\n\n' +
      '• **PUQUIO** *(Activo · Clínicas Estéticas)*: Seguimiento comercial, autodiagnóstico PII-free y tablero de oportunidades — https://puquio-landing.vercel.app/\n' +
      '• **Sillón Vivo 2.0** *(Demo pública · Clínicas Dentales)*: Diagnóstico financiero de sillones vacíos y Lista de Espera Relámpago — https://sillon-vivo-v4.vercel.app/\n' +
      '• **Nodux Valoriza** *(Prototipo ConstruThon 2026 · AEC)*: Auditoría documental multimodal con validación SUNAT y compuerta Poka-Yoke — https://ct-037-nodux.vercel.app/\n\n' +
      '**Demos Interactivas Web:**\n' +
      '1. Plataforma E-Commerce B2B Nodux — https://nx-e-commerce.vercel.app/\n' +
      '2. Nodux Educa (EdTech LMS) — https://nx-educa.vercel.app/\n' +
      '3. Portal Automotriz NX-7 PHEV — https://nx-aut.vercel.app/\n' +
      '4. Web Corporativa Institucional — https://nx-web-corp.vercel.app/' +
      CONTACT_FOOTER
    );
  }

  if (
    q.includes('cotiz') ||
    q.includes('precio') ||
    q.includes('costo') ||
    q.includes('reunion') ||
    q.includes('agendar') ||
    q.includes('diagnostico') ||
    q.includes('contacto') ||
    q.includes('correo') ||
    q.includes('email')
  ) {
    return (
      '**Diagnóstico Técnico & Cotización B2B:**\n\n' +
      'Trabajamos proyectos llave en mano y como brazo técnico especializado para empresas y agencias en **LATAM y EE.UU.**\n\n' +
      'En la sesión inicial auditamos tu flujo real (AS-IS vs. TO-BE) y definimos una arquitectura modular acoplada a tu ERP con retorno cuantificable.\n' +
      '• **Correo:** contacto.nodux@gmail.com\n' +
      '• **WhatsApp:** +51 919 620 888' +
      CONTACT_FOOTER
    );
  }

  if (q.includes('hola') || q.includes('buenos dias') || q.includes('buenas tardes') || q.includes('saludos')) {
    return (
      '¡Hola! Soy **Nodux AI**, consultor técnico de Nodux.\n\n' +
      'Puedo orientarte sobre:\n' +
      '• **PhyData AI:** Pipelines ETL, extracción documental OCR/LLM y tableros ejecutivos.\n' +
      '• **Nodux Flow & Commercial OS:** Terminales B2B (<150 KB, RUC/SUNAT <300ms, acopladas en 72h).\n' +
      '• **Integración de CRMs, APIs, WhatsApp Cloud API y AWS Serverless.**\n' +
      '• Nuestro respaldo técnico (Podio AWS & Finalistas IBM Quantum), equipo y portafolio.\n\n' +
      '¿Qué reto operativo te gustaría evaluar hoy?' +
      CONTACT_FOOTER
    );
  }

  return (
    'En **Nodux** diseñamos infraestructura transaccional B2B, pipelines de datos (**PhyData AI**), terminales ultraligeras (**Nodux Flow**), automatizaciones con IA y arquitectura **Cloud AWS** para eliminar cuellos de botella operativos y fugas de margen sin reemplazar tu ERP actual.\n\n' +
    'Operamos desde Lima, Perú para empresas B2B y agencias en LATAM y EE.UU. ¿Sobre qué capacidad te gustaría profundizar?' +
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
                  maxOutputTokens: 800,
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
          'En **Nodux** estamos listos para evaluar tu arquitectura B2B, datos o automatizaciones.' +
          CONTACT_FOOTER,
      },
      { status: 200 }
    );
  }
}
