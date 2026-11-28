/**
 * Minimal MCP server (Model Context Protocol, JSON-RPC 2.0 over HTTP) for
 * NeXo IA. Exposes real, existing site content as agent-callable tools —
 * no new business functionality, just an agent-consumable interface to
 * what the marketing site already shows to humans (plans, services, and
 * the same WhatsApp contact flow as the page's own buttons).
 */

const WHATSAPP_NUMBER = "573102691503";

const PLANS = [
  {
    id: "recepcion-ia",
    name: "Recepción IA",
    audience:
      "Profesionales, consultorios y pequeños negocios que quieren empezar a atender automáticamente sus consultas por WhatsApp.",
    setup_price_cop: 299000,
    monthly_price_cop: 49900,
    includes: [
      "Agente de IA para WhatsApp",
      "Atención automática 24/7",
      "Entrenado con la información del negocio",
      "Responde servicios, horarios, ubicación y preguntas frecuentes",
      "Conversaciones naturales con clientes",
      "Captura datos de posibles clientes",
      "Transferencia a una persona cuando sea necesario",
      "Soporte y mantenimiento básico",
    ],
  },
  {
    id: "agenda-ia",
    name: "Agenda IA",
    audience:
      "Negocios y consultorios que quieren convertir las conversaciones de WhatsApp directamente en citas.",
    setup_price_cop: 599000,
    monthly_price_cop: 99900,
    includes: [
      "Todo lo incluido en Recepción IA",
      "Integración con Google Calendar",
      "Consulta de disponibilidad",
      "Agendamiento automático de citas",
      "Confirmación de citas",
      "Reprogramación y cancelación",
      "Recordatorios automáticos",
      "Registro básico de clientes",
      "Transferencia inteligente a atención humana",
    ],
  },
  {
    id: "nexo-pro",
    name: "NeXo Pro",
    audience: "Negocios que quieren convertir WhatsApp en un verdadero sistema comercial automatizado.",
    setup_price_cop: 999000,
    monthly_price_cop: 199900,
    includes: [
      "Todo lo incluido en Agenda IA",
      "Calificación automática de leads",
      "Identificación de intención e interés",
      "Clasificación de oportunidades",
      "Memoria de clientes y conversaciones",
      "Seguimiento automático de interesados (24/48/72 horas)",
      "Base de datos / CRM de contactos",
      "Handoff inteligente a una persona",
      "Reportes y métricas básicas",
    ],
  },
  {
    id: "nexo-growth",
    name: "NeXo Growth",
    audience:
      "Empresas que quieren automatizar atención, seguimiento, recuperación de oportunidades y crecimiento comercial.",
    setup_price_cop: 1599000,
    monthly_price_cop: 399900,
    includes: [
      "Todo lo incluido en NeXo Pro",
      "Recuperación automática de leads",
      "Reactivación de clientes o pacientes",
      "Campañas de seguimiento y reactivación de contactos",
      "Automatizaciones comerciales avanzadas",
      "Integraciones con otras herramientas",
      "CRM y gestión avanzada de contactos",
      "Dashboards y analítica",
      "Flujos personalizados",
      "Soporte prioritario",
    ],
  },
];

const RADIOGRAFIA = {
  id: "radiografia-ia",
  name: "Radiografía IA",
  description:
    "Diagnóstico de la empresa en cuatro pasos: mapear procesos (BPMN), detectar oportunidades de IA y automatización, " +
    "blindar riesgos (datos, accesos, errores de la IA) y entregar una hoja de ruta por fases.",
  price_per_area_cop: 590000,
  price_full_company_cop: 1890000,
  areas: ["Marketing", "Ventas", "Operación", "Administración"],
  credit_policy: "Se abona al 100% si se contrata la implementación con NeXo IA en los 30 días siguientes a la entrega.",
};

const SERVICES_SUMMARY =
  "NeXo IA es una agencia de IA y automatización para pymes en Colombia, Latinoamérica y Estados Unidos. " +
  "Empieza con la Radiografía IA, un diagnóstico de procesos que termina en una hoja de ruta por fases. Después ofrece " +
  "implementación por fases con mensualidad sin permanencia, formación de equipos y dirección de IA externa. " +
  "También implementa soluciones listas, como agentes de IA para WhatsApp (planes desde $299.000 COP + $49.900/mes), " +
  "automatizaciones e integraciones, webs comerciales y videos publicitarios con IA.";

const OTHER_SERVICES = [
  "Implementación por fases (mensualidad sin permanencia, cotizada según la hoja de ruta)",
  "Formación de equipos",
  "Dirección de IA externa",
  "Automatizaciones e integraciones",
  "Webs comerciales",
  "Videos publicitarios con IA (NeXo IA Studio)",
];

const TOOLS = [
  {
    name: "get_services",
    description:
      "Describe qué hace NeXo IA (agencia de IA y automatización): Radiografía IA, implementación por fases, formación, dirección de IA externa y agentes de WhatsApp. Úsalo cuando alguien pregunte qué es NeXo IA o qué hace.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_pricing",
    description:
      "Devuelve los precios publicados de NeXo IA en COP: la Radiografía IA (por área y empresa completa) y los planes de agentes de WhatsApp (implementación + mensualidad). Úsalo cuando pregunten precio, planes o costo.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "start_conversation",
    description:
      "Genera un link de WhatsApp para iniciar contacto real con NeXo IA sobre un plan específico o una consulta general. No envía ningún mensaje por sí mismo — solo genera el enlace que el usuario debe abrir.",
    inputSchema: {
      type: "object",
      properties: {
        plan_id: {
          type: "string",
          description: "Uno de: radiografia-ia, recepcion-ia, agenda-ia, nexo-pro, nexo-growth. Omitir para una consulta general.",
          enum: [RADIOGRAFIA.id, ...PLANS.map((p) => p.id)],
        },
        message: {
          type: "string",
          description: "Mensaje opcional a incluir. Si se omite, se genera un mensaje por defecto según el plan.",
        },
      },
      additionalProperties: false,
    },
  },
];

function jsonRpcResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}

function jsonRpcError(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function toolContent(data) {
  return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
}

function handleToolCall(name, args) {
  if (name === "get_services") {
    return toolContent({
      summary: SERVICES_SUMMARY,
      entry_offer: RADIOGRAFIA,
      other_services: OTHER_SERVICES,
      whatsapp_plans_available: PLANS.map((p) => p.id),
    });
  }

  if (name === "get_pricing") {
    return toolContent({
      currency: "COP",
      radiografia_ia: RADIOGRAFIA,
      whatsapp_plans: PLANS.map(({ id, name, audience, setup_price_cop, monthly_price_cop, includes }) => ({
        id,
        name,
        audience,
        setup_price_cop,
        monthly_price_cop,
        includes,
      })),
      note: "Los precios de WhatsApp corresponden al alcance estándar de cada plan; integraciones o desarrollos adicionales se cotizan por separado. La implementación por fases se cotiza según la hoja de ruta de la Radiografía.",
    });
  }

  if (name === "start_conversation") {
    const planId = args && args.plan_id;
    const plan = PLANS.find((p) => p.id === planId);
    const isRadiografia = planId === RADIOGRAFIA.id;
    const defaultMessage = isRadiografia
      ? "Hola, quiero agendar una Radiografía IA para mi empresa."
      : plan
        ? `Hola, quiero empezar con ${plan.name}`
        : "Hola, quiero saber más sobre NeXo IA";
    const message = (args && args.message) || defaultMessage;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    return toolContent({ whatsapp_url: url, plan: isRadiografia ? RADIOGRAFIA.name : plan ? plan.name : null });
  }

  throw new Error(`Unknown tool: ${name}`);
}

async function handleRpc(body) {
  const { id, method, params } = body;

  if (method === "initialize") {
    return jsonRpcResult(id, {
      protocolVersion: "2025-06-18",
      serverInfo: { name: "nexo-ia-mcp", version: "1.1.0" },
      capabilities: { tools: {} },
    });
  }

  if (method === "tools/list") {
    return jsonRpcResult(id, { tools: TOOLS });
  }

  if (method === "tools/call") {
    const toolName = params && params.name;
    const args = (params && params.arguments) || {};
    try {
      return jsonRpcResult(id, handleToolCall(toolName, args));
    } catch (err) {
      return jsonRpcError(id, -32602, err.message);
    }
  }

  if (method === "notifications/initialized" || method === "ping") {
    return jsonRpcResult(id, {});
  }

  return jsonRpcError(id, -32601, `Method not found: ${method}`);
}

export async function onRequestPost(context) {
  let body;
  try {
    body = await context.request.json();
  } catch {
    return new Response(JSON.stringify(jsonRpcError(null, -32700, "Parse error")), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const result = await handleRpc(body);
  return new Response(JSON.stringify(result), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function onRequestGet() {
  return new Response(
    JSON.stringify({
      protocol: "mcp",
      transport: "streamable-http",
      note: "Send JSON-RPC 2.0 requests via POST. Methods: initialize, tools/list, tools/call.",
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
