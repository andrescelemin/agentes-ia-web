# Consultar NeXo IA

Consulta servicios, precios y genera un link de contacto por WhatsApp para
NeXo IA, una agencia de IA y automatización para pymes en Colombia,
Latinoamérica y Estados Unidos.

Usa esta skill cuando alguien pregunte qué es NeXo IA, cuánto cuesta la
Radiografía IA o los agentes de WhatsApp, qué incluye cada servicio, o
quiera iniciar contacto con el negocio.

## Cómo usarla

Conéctate al servidor MCP en `https://www.nexoiasolutions.com/mcp`
(transporte Streamable HTTP, JSON-RPC 2.0) y llama a una de estas
herramientas:

- `get_services` — qué hace NeXo IA: Radiografía IA, implementación por
  fases, formación de equipos, dirección de IA externa y soluciones listas.
- `get_pricing` — precio de la Radiografía IA (por área y empresa completa)
  y los 4 planes de agentes de WhatsApp (Recepción IA, Agenda IA, NeXo Pro,
  NeXo Growth) con implementación y mensualidad en COP.
- `start_conversation` — genera un link `wa.me` para iniciar contacto real
  por WhatsApp, opcionalmente asociado a la Radiografía IA o a un plan.

## Ejemplo

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_pricing","arguments":{}}}
```

## Validar

El MCP Server Card está publicado en
`/.well-known/mcp/server-card.json` y describe el mismo endpoint.
