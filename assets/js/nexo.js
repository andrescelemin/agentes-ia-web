/* NeXo IA — comportamiento compartido del sitio.
   Cada bloque se activa solo si sus elementos existen en la página. */
(function(){
  'use strict';
  var N8N_WEBHOOK_URL = 'https://n8n-n8n.pqtz58.easypanel.host/webhook/02537f66-fe8d-43b3-b666-e0504d665b35';
  var WA_NUMBER = '573102691503';

  // Consent Mode v2: por si una página no lo definió en el <head>.
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };

  // ---------- Consentimiento de cookies y medición ----------
  (function cookieConsent(){
    var GA_MEASUREMENT_ID = 'G-FMYF58DBNF';
    var META_PIXEL_ID = '1612251387088810';
    var CLARITY_ID = 'ygbsvhq2xn';
    var STORAGE_KEY = 'cookie_consent';

    var consentAnalytics = false;
    var gaLoaded = false, metaLoaded = false, clarityLoaded = false;

    window.hasAnalyticsConsent = function(){ return consentAnalytics; };
    window.trackEvent = function(name, params){
      if (!consentAnalytics) return;
      params = params || {};
      window.dataLayer.push(Object.assign({ event: name }, params));
      if (typeof window.gtag === 'function') window.gtag('event', name, params);
      if (typeof window.fbq === 'function') window.fbq('trackCustom', name, params);
    };

    function getConsent(){
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch(e){ return null; }
    }
    function saveConsent(analytics){
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: analytics, decided: true, ts: new Date().toISOString() }));
      } catch(e){}
    }
    function loadGA(id){
      if (gaLoaded) return; gaLoaded = true;
      var s = document.createElement('script'); s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.appendChild(s);
      window.gtag('js', new Date());
      window.gtag('config', id);
    }
    function loadMetaPixel(id){
      if (metaLoaded) return; metaLoaded = true;
      /* eslint-disable */
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
      window.fbq('init', id);
      window.fbq('consent', 'grant');
      window.fbq('track', 'PageView');
    }
    function loadClarity(id){
      if (clarityLoaded) return; clarityLoaded = true;
      /* eslint-disable */
      (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window, document, 'clarity', 'script', id);
      /* eslint-enable */
      if (typeof window.clarity === 'function') {
        window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
      }
    }
    function applyConsent(analytics){
      consentAnalytics = !!analytics;
      if (!analytics) return;
      window.gtag('consent', 'update', {
        analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
      });
      loadGA(GA_MEASUREMENT_ID);
      loadMetaPixel(META_PIXEL_ID);
      loadClarity(CLARITY_ID);
    }
    function revokeConsent(){
      var hadTrackers = gaLoaded || metaLoaded || clarityLoaded;
      consentAnalytics = false;
      window.gtag('consent', 'update', {
        analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
      });
      if (typeof window.fbq === 'function') window.fbq('consent', 'revoke');
      if (typeof window.clarity === 'function') {
        window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
        window.clarity('consent', false);
      }
      if (hadTrackers) window.location.reload();
    }

    var existing = getConsent();
    if (existing && existing.decided) applyConsent(existing.analytics);

    var banner = document.getElementById('cookieBanner');
    var overlay = document.getElementById('cookieModalOverlay');
    var toggle = document.getElementById('cookieAnalyticsToggle');
    if (!banner || !overlay || !toggle) return;

    if (!(existing && existing.decided)) banner.classList.add('is-visible');
    function hideBanner(){ banner.classList.remove('is-visible'); }
    function openModal(){
      var current = getConsent();
      toggle.checked = current ? !!current.analytics : false;
      overlay.classList.add('is-visible');
    }
    function closeModal(){ overlay.classList.remove('is-visible'); }

    document.getElementById('cookieAccept').addEventListener('click', function(){
      saveConsent(true); hideBanner(); applyConsent(true);
    });
    document.getElementById('cookieReject').addEventListener('click', function(){
      saveConsent(false); consentAnalytics = false; hideBanner();
    });
    document.getElementById('cookieSettings').addEventListener('click', openModal);
    document.getElementById('cookieSavePrefs').addEventListener('click', function(){
      var analytics = toggle.checked;
      var wasAnalytics = consentAnalytics;
      saveConsent(analytics); closeModal(); hideBanner();
      if (analytics) applyConsent(true);
      else if (wasAnalytics) revokeConsent();
    });
    overlay.addEventListener('click', function(e){ if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeModal(); });
    var footerLink = document.getElementById('footerCookieSettings');
    if (footerLink) footerLink.addEventListener('click', function(e){ e.preventDefault(); openModal(); });
  })();

  // ---------- Eventos de conversión ----------
  (function conversionEvents(){
    var track = function(name, params){ window.trackEvent && window.trackEvent(name, params); };
    document.querySelectorAll('a[href*="wa.me"]').forEach(function(el){
      el.addEventListener('click', function(){
        var label = (el.textContent || el.getAttribute('aria-label') || 'whatsapp').trim();
        track('whatsapp_click', { label: label });
        if (/radiograf/i.test(label)) track('radiografia_solicitada', { label: label, origen: 'whatsapp' });
        if (el.closest('#navbar')) track('CTA_NAV_WHATSAPP', { label: label });
        else if (el.closest('#inicio')) track('CTA_HERO_WHATSAPP', { label: label });
        else if (el.closest('#radiografia')) track('CTA_RADIOGRAFIA', { label: label });
        else if (el.closest('#soluciones')) track('CTA_SOLUCIONES', { label: label });
        else if (el.closest('#demo')) track('CTA_DEMO_WHATSAPP', { label: label });
        else if (el.classList.contains('whatsapp-float')) track('WHATSAPP_FLOATING_CLICK', { label: label });
        else if (el.closest('#planes')) {
          var card = el.closest('.plan-card');
          var plan = card && card.querySelector('h3') ? card.querySelector('h3').textContent.trim() : '';
          if (/recepci[oó]n/i.test(plan)) track('CTA_PLAN_RECEPCION', { label: label });
          else if (/agenda/i.test(plan)) track('CTA_PLAN_AGENDA', { label: label });
          else if (/pro/i.test(plan)) track('CTA_PLAN_PRO', { label: label });
          else if (/growth/i.test(plan)) track('CTA_PLAN_GROWTH', { label: label });
        }
      });
    });

    var fired = {};
    var ticking = false;
    function checkDepth(){
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      var pct = Math.round((window.scrollY / docHeight) * 100);
      [25, 50, 75, 90].forEach(function(t){
        if (pct >= t && !fired[t]) { fired[t] = true; track('scroll_depth', { percent: t }); }
      });
    }
    window.addEventListener('scroll', function(){
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function(){ checkDepth(); ticking = false; });
    }, { passive: true });
  })();

  // ---------- Navegación ----------
  (function nav(){
    var navbar = document.getElementById('navbar');
    if (navbar) {
      var onScroll = function(){ navbar.classList.toggle('scrolled', window.scrollY > 8); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');
    if (!navToggle || !navLinks) return;
    function setOpen(open){
      navLinks.classList.toggle('open', open);
      navToggle.textContent = open ? '✕' : '☰';
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    navToggle.addEventListener('click', function(){ setOpen(!navLinks.classList.contains('open')); });
    navLinks.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setOpen(false); }); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') setOpen(false); });
  })();

  // ---------- Formulario de contacto -> n8n ----------
  (function contactForm(){
    var form = document.getElementById('contactForm');
    if (!form) return;
    var submit = document.getElementById('cfSubmit');
    var status = document.getElementById('cfStatus');
    var tabRapido = document.getElementById('tabRapido');
    var tabDiag = document.getElementById('tabDiagnostico');
    var diagFields = document.getElementById('diagnosticoFields');
    var mensajeEl = form.querySelector('#cf-mensaje');
    var problemaEl = form.querySelector('#cf-problema');
    var fieldMensaje = document.getElementById('fieldMensaje');
    var activeTab = 'rapido';

    var started = false;
    form.addEventListener('focusin', function(){
      if (started) return; started = true;
      window.trackEvent && window.trackEvent('FORM_START', { origen: 'formulario-contacto' });
    });

    function setTab(tab){
      activeTab = tab;
      var diag = tab === 'diagnostico';
      if (tabRapido && tabDiag) {
        tabRapido.classList.toggle('is-active', !diag);
        tabDiag.classList.toggle('is-active', diag);
        tabRapido.setAttribute('aria-selected', String(!diag));
        tabDiag.setAttribute('aria-selected', String(diag));
      }
      if (diagFields) diagFields.hidden = !diag;
      if (fieldMensaje) fieldMensaje.hidden = diag;
      if (mensajeEl) mensajeEl.required = !diag;
      if (problemaEl) problemaEl.required = diag;
      submit.textContent = diag ? 'Solicitar mi Radiografía IA' : 'Enviar mensaje';
    }
    if (tabRapido && tabDiag) {
      tabRapido.addEventListener('click', function(){ setTab('rapido'); });
      tabDiag.addEventListener('click', function(){ setTab('diagnostico'); });
    }
    if (location.hash === '#radiografia-form' && tabDiag) setTab('diagnostico');
    document.querySelectorAll('[data-open-diagnostico]').forEach(function(el){
      el.addEventListener('click', function(){ if (tabDiag) setTab('diagnostico'); });
    });

    function val(name){ var el = form.elements[name]; return el ? String(el.value || '').trim() : ''; }
    function showError(msg){ status.textContent = msg; status.className = 'form-status err'; }

    form.addEventListener('submit', function(e){
      e.preventDefault();
      if (val('hp_field_x7')) return; // honeypot

      var diag = activeTab === 'diagnostico';
      var mensaje = diag ? val('problema') : val('mensaje');
      if (diag) {
        var extra = [];
        if (val('area')) extra.push('Área: ' + val('area'));
        if (val('equipo')) extra.push('Tamaño del equipo: ' + val('equipo'));
        if (extra.length) mensaje = mensaje + '\n\n' + extra.join('\n');
      }
      var data = {
        tipo_formulario: activeTab,
        nombre: val('nombre'),
        email: val('email'),
        telefono: val('telefono'),
        servicio: val('servicio') || (diag ? 'Radiografía IA' : ''),
        mensaje: mensaje,
        acepta_privacidad: !!(form.elements.acepta_privacidad && form.elements.acepta_privacidad.checked),
        origen: 'web-agentes-ia',
        fecha: new Date().toISOString()
      };
      if (diag) {
        ['negocio', 'ciudad', 'tipo_negocio', 'canal_principal', 'presupuesto', 'urgencia', 'horario_contacto', 'area', 'equipo']
          .forEach(function(k){ data[k] = val(k); });
      }

      if (!data.nombre || !data.email || !(diag ? val('problema') : val('mensaje'))) {
        showError(diag ? 'Completa tu nombre, tu email y qué te gustaría mejorar.' : 'Completa tu nombre, tu email y tu mensaje.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        showError('Revisa tu email: parece que le falta algo.');
        return;
      }
      if (!data.acepta_privacidad) {
        showError('Para enviarlo, acepta la Política de Privacidad.');
        return;
      }

      var label = submit.textContent;
      submit.disabled = true;
      submit.textContent = 'Enviando…';
      status.textContent = '';
      status.className = 'form-status';

      fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(function(res){
        if (!res.ok) throw new Error('bad response');
        var origen = diag ? 'formulario-diagnostico' : 'formulario-contacto';
        window.trackEvent && window.trackEvent('FORM_SUBMIT', { origen: origen });
        if (window.hasAnalyticsConsent && window.hasAnalyticsConsent()) {
          if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { method: 'website_form' });
          if (typeof window.fbq === 'function') window.fbq('track', 'Lead', { content_name: 'Formulario NeXo IA' });
        }
        form.reset();
        window.location.href = 'gracias.html?' + new URLSearchParams({ servicio: data.servicio || '', origen: origen }).toString();
      }).catch(function(){
        showError('No se pudo enviar. Escríbenos por WhatsApp al +57 310 269 1503 y te respondemos por ahí.');
        submit.disabled = false;
        submit.textContent = label;
      });
    });
  })();

  // ---------- Chat del sitio (respuestas preprogramadas) ----------
  (function chatWidget(){
    var toggle = document.getElementById('chatToggle');
    var win = document.getElementById('chatWindow');
    var body = document.getElementById('chatBody');
    if (!toggle || !win || !body) return;

    var isOpen = false, started = false, leadStep = null, inputRow = null;
    var lead = { nombre: '', negocio: '', telefono: '' };
    var onWaPage = !!document.getElementById('planes');

    var flows = {
      root: {
        bot: 'Hola, soy el asistente de NeXo IA. ¿En qué te ayudo?',
        options: [
          { label: '¿Qué hace NeXo IA?', next: 'services' },
          { label: '¿Qué es la Radiografía IA?', next: 'radiografia' },
          { label: 'Agentes de WhatsApp y precios', next: 'plans' },
          { label: 'Quiero que me contacten', action: 'lead' },
          { label: 'Hablar por WhatsApp ahora', action: 'whatsapp' }
        ]
      },
      services: {
        bot: 'Somos una agencia de IA y automatización. Primero entendemos cómo funciona tu empresa con una Radiografía IA; después implementamos por fases lo que de verdad vale la pena: agentes, automatizaciones, integraciones y formación para tu equipo.',
        options: [
          { label: 'Ver el método', action: 'scroll', target: '#metodo', page: 'index.html#metodo' },
          { label: '¿Qué es la Radiografía IA?', next: 'radiografia' },
          { label: '⬅ Volver al menú', next: 'root' }
        ]
      },
      radiografia: {
        bot: 'Es un diagnóstico de tu empresa: mapeamos tus procesos, detectamos oportunidades de IA y automatización, revisamos riesgos y te entregamos una hoja de ruta por fases.\n• Por área: $590.000 COP\n• Las 4 áreas: $1.890.000 COP\nSi contratas la implementación en los 30 días siguientes, se abona al 100%.',
        options: [
          { label: 'Quiero agendarla', action: 'whatsapp', text: 'Hola, quiero agendar una Radiografía IA para mi empresa.' },
          { label: 'Quiero que me contacten', action: 'lead' },
          { label: '⬅ Volver al menú', next: 'root' }
        ]
      },
      plans: {
        bot: 'Agentes de IA para WhatsApp:\n• Recepción IA — $299.000 + $49.900/mes\n• Agenda IA — $599.000 + $99.900/mes\n• NeXo Pro — $999.000 + $199.900/mes\n• NeXo Growth — $1.599.000 + $399.900/mes',
        options: [
          { label: 'Ver los planes completos', action: 'scroll', target: '#planes', page: 'whatsapp.html#planes' },
          { label: 'Quiero que me contacten', action: 'lead' },
          { label: '⬅ Volver al menú', next: 'root' }
        ]
      }
    };

    function scrollToBottom(){ body.scrollTop = body.scrollHeight; }
    function addMessage(cls, text, html){
      var el = document.createElement('div');
      el.className = 'chat-msg ' + cls;
      el.style.whiteSpace = 'pre-line';
      if (html) el.innerHTML = text; else el.textContent = text;
      body.appendChild(el);
      scrollToBottom();
    }
    function clearOptions(){ body.querySelectorAll('.chat-options').forEach(function(n){ n.remove(); }); }
    function addOptions(options){
      var wrap = document.createElement('div');
      wrap.className = 'chat-options';
      options.forEach(function(opt){
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-option-btn';
        btn.textContent = opt.label;
        btn.addEventListener('click', function(){ addMessage('user', opt.label); clearOptions(); handle(opt); });
        wrap.appendChild(btn);
      });
      body.appendChild(wrap);
      scrollToBottom();
    }
    function go(key){ var s = flows[key]; if (!s) return; addMessage('bot', s.bot); addOptions(s.options); }
    function openWhatsApp(text){
      var parts = [];
      if (lead.nombre) parts.push('Soy ' + lead.nombre);
      if (lead.negocio) parts.push('de ' + lead.negocio);
      var msg = text || ('Hola, vengo del chat de la web y quiero más información' + (parts.length ? '. ' + parts.join(' ') + '.' : ''));
      window.trackEvent && window.trackEvent('whatsapp_click', { label: 'chat-web' });
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    }
    function handle(opt){
      if (opt.action === 'whatsapp') return openWhatsApp(opt.text);
      if (opt.action === 'lead') return startLead();
      if (opt.action === 'scroll') {
        var target = document.querySelector(opt.target);
        if (target && !(opt.target === '#planes' && !onWaPage)) {
          toggleChat(false);
          target.scrollIntoView({ behavior: 'smooth' });
        } else if (opt.page) {
          window.location.href = opt.page;
        }
        return;
      }
      if (opt.next) go(opt.next);
    }
    function showInput(placeholder, type){
      hideInput();
      inputRow = document.createElement('div');
      inputRow.className = 'chat-input-row';
      var input = document.createElement('input');
      input.type = type || 'text';
      input.placeholder = placeholder;
      input.autocomplete = 'off';
      input.setAttribute('aria-label', placeholder);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Enviar');
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>';
      inputRow.appendChild(input);
      inputRow.appendChild(btn);
      win.insertBefore(inputRow, win.querySelector('.chat-disclaimer'));
      var send = function(){
        var v = input.value.trim();
        if (!v) return;
        addMessage('user', v);
        hideInput();
        onLeadInput(v);
      };
      btn.addEventListener('click', send);
      input.addEventListener('keydown', function(e){ if (e.key === 'Enter') send(); });
      setTimeout(function(){ input.focus(); }, 50);
    }
    function hideInput(){ if (inputRow && inputRow.parentNode) inputRow.parentNode.removeChild(inputRow); inputRow = null; }
    function startLead(){
      leadStep = 'nombre';
      addMessage('bot', 'Perfecto. Al compartir tus datos aceptas nuestra <a href="privacidad.html" target="_blank" rel="noopener">Política de Privacidad</a>. ¿Cómo te llamas?', true);
      showInput('Tu nombre');
    }
    function onLeadInput(v){
      if (leadStep === 'nombre') {
        lead.nombre = v; leadStep = 'negocio';
        addMessage('bot', 'Gracias, ' + v + '. ¿Cómo se llama tu empresa o negocio?');
        showInput('Nombre de tu empresa');
      } else if (leadStep === 'negocio') {
        lead.negocio = v; leadStep = 'telefono';
        addMessage('bot', '¿A qué WhatsApp te escribimos? Incluye el código de país.');
        showInput('+57 300 000 0000', 'tel');
      } else if (leadStep === 'telefono') {
        lead.telefono = v; leadStep = null;
        submitLead();
      }
    }
    function submitLead(){
      addMessage('bot', 'Enviando tus datos…');
      fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tipo_formulario: 'chat-web', nombre: lead.nombre, negocio: lead.negocio, telefono: lead.telefono,
          email: '', servicio: '', mensaje: 'Contacto iniciado desde el chat web',
          acepta_privacidad: true, origen: 'chat-web', fecha: new Date().toISOString()
        })
      }).then(function(res){
        if (!res.ok) throw new Error('bad response');
        window.trackEvent && window.trackEvent('form_submit_success', { origen: 'chat-web' });
        addMessage('bot', 'Listo, ' + lead.nombre + '. Ya tenemos tus datos y te escribimos pronto. Si prefieres adelantar, continúa por WhatsApp.');
        addOptions([{ label: 'Continuar por WhatsApp', action: 'whatsapp' }, { label: '⬅ Volver al menú', next: 'root' }]);
      }).catch(function(){
        addMessage('bot', 'No se pudieron enviar tus datos. Escríbenos directo por WhatsApp y seguimos por ahí.');
        addOptions([{ label: 'Hablar por WhatsApp ahora', action: 'whatsapp' }, { label: '⬅ Volver al menú', next: 'root' }]);
      });
    }
    function toggleChat(force){
      isOpen = typeof force === 'boolean' ? force : !isOpen;
      win.classList.toggle('is-open', isOpen);
      win.setAttribute('aria-hidden', String(!isOpen));
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Cerrar chat de ayuda' : 'Abrir chat de ayuda');
      if (isOpen && !started) { started = true; go('root'); }
    }
    toggle.addEventListener('click', function(){ toggleChat(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && isOpen) toggleChat(false); });
  })();

  // Año del pie de página
  var year = document.getElementById('footerYear');
  if (year) year.textContent = '© ' + new Date().getFullYear() + ' NeXo IA. Todos los derechos reservados.';
})();
