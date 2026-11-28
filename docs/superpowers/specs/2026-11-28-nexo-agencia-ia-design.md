# Rediseño nexoiasolutions.com — NeXo IA como agencia de IA

Fecha: 2026-11-28 · Aprobado por Andrés Celemín en conversación (decisiones abajo).

## Intención
El sitio actual vende solo agentes de WhatsApp a precio bajo. Ese mensaje está "quemado", atrae casi únicamente consultorios y hace que una empresa de servicios o B2B lea a NeXo IA como "otro chatbot". Se reposiciona NeXo IA como **agencia de IA y automatización / socio tecnológico**, con un diagnóstico pagado como puerta de entrada, inspirado (no copiado) en el modelo de consultora de IA del material de referencia.

## Objetivos
- Atraer pymes de cualquier sector (servicios, B2B, comercio, salud, belleza) además de consultorios.
- Vender primero la **Radiografía IA** (diagnóstico), luego implementación por fases con mensualidad.
- Transmitir confianza: método visible, casos reales, testimonios reales, fundador visible, principios.
- Identidad nueva: logo, paleta y tipografía que se separen de la estética genérica de "IA morada".

## No objetivos
- No se eliminan los planes de WhatsApp: se mudan a `/whatsapp.html`.
- No se tocan los subdominios consultorios. y beauty.
- No se cambia hosting, dominio ni el webhook de n8n.

## Anti-objetivos (fracaso aunque "funcione")
- Testimonios, logos, cifras o resultados no verificables.
- Copiar textos, nombres o precios del material de referencia.
- Romper formulario → n8n, analítica con consentimiento, chat o páginas legales.
- Perder el destino de anuncios que hoy apuntan al plan Recepción IA.

## Decisiones de Andrés (2026-11-28)
- Precio Radiografía IA: **COP 590.000 por área** o **COP 1.890.000 las 4 áreas**, 100% abonable si contratan implementación en los 30 días siguientes.
- Testimonios actuales (6): **son reales, se mantienen**.
- Franja de logos de clientes: **se quita**.
- Identidad: **Dirección A "Consultora con criterio"**.

## Enfoques considerados
1. **Agencia como paraguas + WhatsApp como solución lista (elegido).** Home = agencia; planes de WhatsApp en página propia; landings verticales intactas. Mantiene lo que hoy vende y abre mercado.
2. Sustituir todo por consultoría pura. Descartado: el diagnóstico es más caro y necesita confianza; se pierde la oferta de entrada que entienden los consultorios.
3. Solo re-skin visual. Descartado: no resuelve el posicionamiento.

## Posicionamiento y oferta
- Marca: "NeXo IA · Agencia de IA y automatización". Rol: socio tecnológico.
- Mensaje central: antes de automatizar, entendemos cómo funciona tu empresa.
- **Método NeXo** (propio): Mapear (procesos por área) → Detectar (oportunidades: IA, herramientas, trabajo duplicado) → Blindar (riesgos, datos y seguridad; Ley 1581 de 2012 en Colombia) → Hoja de ruta (fases 0/1/2).
- **4 áreas**: Marketing, Ventas, Operación (entrega del servicio), Administración.
- **Escalera**: Radiografía IA → Implementación por fases con mensualidad sin permanencia ("Socio Tecnológico", precio según hoja de ruta) → Formación de equipos → Dirección de IA externa (CAIO fraccional). Sin precio publicado salvo la Radiografía.
- **Soluciones listas**: Agentes de atención por WhatsApp (link a `/whatsapp.html`, "desde $299.000"), Automatizaciones (n8n/integraciones), Webs comerciales, Contenido con IA (NeXo IA Studio, sin precio: en validación).
- **Casos reales** (sin cifras): M&F Ingeniería en Personas (sistema comercial: captura WhatsApp, agente comercial con aprobación humana, CRM con scoring, seguimiento, agenda, monitoreo) y Perfect Dent (asistente de citas con Google Calendar y traspaso a personal).
- Sectores: Salud (→ consultorios.), Belleza y bienestar (→ beauty.), Servicios profesionales y B2B, Comercio local.

## Identidad (Dirección A)
- Colores: Tinta `#0E1726`, Papel `#F5F2EC`, Blanco `#FFFFFF`, Naranja señal `#FF5B1F` (CTA con texto tinta, contraste ≈5.8:1), Naranja texto `#C2410C` (solo texto pequeño sobre papel), Línea `#E4DED3`, Texto secundario `#4A5363`.
- Tipografía: Fraunces (titulares, cursiva naranja para énfasis), Manrope (texto), JetBrains Mono (etiquetas técnicas).
- Logo: "N" formada por dos barras (procesos) unidas por una diagonal (el nexo) y un punto naranja; wordmark "NeXo" en Fraunces + "IA" en mono. Respetar capitalización "NeXo IA".

## Arquitectura
- Sitio estático en Cloudflare Pages (repo `agentes-ia-web`), sin build.
- Nuevo `assets/css/nexo.css` y `assets/js/nexo.js` compartidos.
- Conservar: IDs de GA4/Meta Pixel/Clarity, Consent Mode v2, eventos (`whatsapp_click`, `FORM_START`, `FORM_SUBMIT`, `generate_lead`, `Lead`, CTA_*), honeypot, redirección a `gracias.html`, webhook n8n.
- Quitar del home el video scroll de 11 MB.
- Actualizar metadatos, JSON-LD, `llms.txt`, `sitemap.xml`, `.well-known/*`, `functions/mcp.js`.
- Publicación: rama `rediseno-agencia-ia` → vista previa de Cloudflare → merge a `main` con OK de Andrés.

## Queda a criterio del constructor
Microcopys, ilustración del hero (mapa de procesos animado en SVG/CSS), orden fino de secciones, iconografía.
