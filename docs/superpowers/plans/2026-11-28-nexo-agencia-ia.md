# NeXo IA como agencia de IA — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar el sitio de "agentes de WhatsApp" por un sitio de agencia de IA con la Radiografía IA como oferta de entrada y la identidad A.

**Architecture:** Sitio estático (Cloudflare Pages, sin build). CSS y JS se extraen a `assets/css/nexo.css` y `assets/js/nexo.js`, compartidos por todas las páginas. El home se reescribe; los planes de WhatsApp pasan a `whatsapp.html`.

**Tech Stack:** HTML/CSS/JS vanilla, Google Fonts (Fraunces, Manrope, JetBrains Mono), Python 3 + Pillow para assets, `node --check` y un verificador Python para pruebas.

**Spec:** `docs/superpowers/specs/2026-11-28-nexo-agencia-ia-design.md`

## Global Constraints
- Marca exacta "NeXo IA"; nunca "Smart Consulting" ni "Smart Prompt Solutions".
- Radiografía IA: "$590.000 COP por área", "$1.890.000 COP las 4 áreas", 100% abonable si contratan implementación en 30 días.
- Colores: `#0E1726`, `#F5F2EC`, `#FFFFFF`, `#FF5B1F`, `#C2410C`, `#E4DED3`, `#4A5363`.
- Fuentes: Fraunces, Manrope, JetBrains Mono.
- IDs de medición sin cambios: `G-FMYF58DBNF`, `1612251387088810`, `ygbsvhq2xn`; webhook n8n sin cambios.
- Sin logos de clientes; los 6 testimonios se conservan textualmente.
- WhatsApp comercial: `573102691503`.

## Review Focus
- Visitante que rechaza cookies: ningún script de medición se carga, el formulario sigue enviando.
- Móvil a 375 px: menú, hero, tarjetas de precio y formulario sin desbordes horizontales.
- Formulario con campos vacíos o sin aceptar privacidad: mensaje de error, no envía.
- Anuncio que llega a `/whatsapp.html`: ve los 4 planes con precios y CTA a WhatsApp.
- Enlaces internos (`#ancla`, páginas legales, subdominios): ninguno roto.

---

### Task 1: Identidad visual

**Files:** Create `assets/logo-nexo.svg`, `assets/logo-mark.svg`, `scripts/build_assets.py`; Modify `assets/logo-nexo.png`, `assets/apple-touch-icon.png`, `favicon.ico`, `assets/og-image.jpg`.

- [ ] Dibujar marca N-nexo (viewBox 0 0 40 40: barras tinta, diagonal, punto `#FF5B1F`) y wordmark.
- [ ] `scripts/build_assets.py` rasteriza la marca a 512/180/48/32/16 px y compone `og-image.jpg` 1200×630 (papel, titular en Fraunces).
- [ ] Verificar: abrir cada PNG y confirmar tamaño y legibilidad a 32 px.
- [ ] Commit.

### Task 2: CSS y JS compartidos

**Files:** Create `assets/css/nexo.css`, `assets/js/nexo.js`, `scripts/check_site.py`.

**Interfaces — Produces:** clases `.container .btn .btn-primary .btn-ghost .eyebrow .section .reveal .card`; IDs que `nexo.js` espera si existen: `navbar navToggle navLinks contactForm cfSubmit cfStatus tabRapido tabDiagnostico diagnosticoFields cookieBanner cookieModalOverlay cookieAnalyticsToggle cookieAccept cookieReject cookieSettings cookieSavePrefs footerCookieSettings chatToggle chatWindow chatBody`; globals `window.trackEvent(name, params)`, `window.hasAnalyticsConsent()`.

- [ ] `scripts/check_site.py`: falla si un `href` interno apunta a archivo/ancla inexistente, si aparecen "Falabella", "Movistar", "Smart Consulting", si faltan los 6 nombres de testimonios en `index.html`, si faltan los precios de la Radiografía, o si un ID listado arriba está duplicado.
- [ ] `nexo.js`: portar del `index.html` original cookieConsent, conversionEvents, chatWidget (flujos actualizados a agencia), nav, form, reveal; cada bloque se omite si su elemento no existe.
- [ ] `node --check assets/js/nexo.js` → sin salida.
- [ ] Commit.

### Task 3: Home de agencia

**Files:** Modify `index.html` (reescritura completa).

Secciones: nav · hero con mapa de procesos · problema · 4 áreas · Método NeXo · Radiografía IA (precios) · escalera de servicios · soluciones listas · casos · testimonios · sectores · principios · fundador · FAQ · contacto · footer · chat · cookies.

- [ ] Escribir HTML con metadatos, JSON-LD (`ProfessionalService` + `FAQPage`) acordes al nuevo posicionamiento.
- [ ] Opciones del select `servicio`: Radiografía IA – 1 área; Radiografía IA – completa; Implementación por fases; Formación de equipos; Dirección de IA externa; Agente de WhatsApp; Automatizaciones; Web comercial; Contenido con IA; Otro / No estoy seguro.
- [ ] `python3 scripts/check_site.py` → "OK".
- [ ] Commit.

### Task 4: /whatsapp y páginas secundarias

**Files:** Create `whatsapp.html`; Modify `gracias.html`, `404.html`, 6 páginas legales, `llms.txt`, `sitemap.xml`, `.well-known/ai-catalog.json`, `.well-known/mcp/server-card.json`, `.well-known/agent-skills/nexo-ia-consulta/SKILL.md`, `functions/mcp.js`.

- [ ] `whatsapp.html`: hero, demo de conversación, 4 planes con precios actuales, proceso, FAQ de WhatsApp, CTA; eventos CTA_PLAN_* intactos (`#planes .plan-card h3`).
- [ ] Legales y gracias/404: nuevo logo, paleta y fuentes; corregir en privacidad la frase "No usamos cookies de seguimiento".
- [ ] `python3 scripts/check_site.py` → "OK"; `node --check functions/mcp.js`.
- [ ] Commit.

### Task 5: Verificación y publicación

- [ ] Servidor local; revisar en navegador escritorio y 375 px; consola sin errores.
- [ ] Push `rediseno-agencia-ia`; abrir URL de vista previa de Cloudflare.
- [ ] Con OK de Andrés: merge a `main` y verificar nexoiasolutions.com.
