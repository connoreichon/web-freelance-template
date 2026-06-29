(function () {

  // Inyecta el color primario del config
  const root = document.documentElement;
  root.style.setProperty('--p',       CONFIG.colorPrimario);
  root.style.setProperty('--p-dark',  darken(CONFIG.colorPrimario, 22));
  root.style.setProperty('--p-light', hexAlpha(CONFIG.colorPrimario, .1));

  // SEO
  document.getElementById('meta-title').textContent = CONFIG.metaTitle;
  document.getElementById('meta-desc').setAttribute('content', CONFIG.metaDescription);

  // NAV
  document.getElementById('nav-logo').textContent = CONFIG.negocio;
  setHref('nav-cta',   `tel:${strip(CONFIG.telefono)}`);
  document.getElementById('nav-cta').textContent = CONFIG.telefono;
  setHref('menu-tel',  `tel:${strip(CONFIG.telefono)}`);
  document.getElementById('menu-tel').textContent = 'Llamar: ' + CONFIG.telefono;

  // BURGER
  document.getElementById('nav-burger').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('open');
  });
  document.querySelectorAll('.mobile-link').forEach(a =>
    a.addEventListener('click', () => document.getElementById('mobile-menu').classList.remove('open'))
  );

  // HERO
  document.getElementById('hero-badge').textContent = '📍 ' + CONFIG.zona;
  document.getElementById('hero-title').textContent = CONFIG.negocio;
  document.getElementById('hero-desc').textContent  = CONFIG.descripcion;
  setHref('hero-tel', `tel:${strip(CONFIG.telefono)}`);
  document.getElementById('hero-tel').prepend(phoneIcon());
  setHref('hero-wa', waUrl());
  document.getElementById('hero-icon-bg').textContent = CONFIG.servicios[0]?.emoji ?? '🔧';

  // STATS
  const statsData = CONFIG.stats || [
    { num: '+15', label: 'Años de experiencia' },
    { num: '+500', label: 'Clientes satisfechos' },
    { num: '1h',   label: 'Tiempo de respuesta' },
    { num: '100%', label: 'Trabajos garantizados' },
  ];
  const sg = document.getElementById('stats-grid');
  statsData.forEach(s => {
    sg.insertAdjacentHTML('beforeend', `
      <div class="stat-item">
        <div class="stat-item__num">${s.num}</div>
        <div class="stat-item__label">${s.label}</div>
      </div>`);
  });

  // SERVICIOS
  const grid = document.getElementById('servicios-grid');
  CONFIG.servicios.forEach(s => {
    grid.insertAdjacentHTML('beforeend', `
      <div class="servicio-card">
        <div class="servicio-card__icon">${s.svg ? s.svg : defaultIcon()}</div>
        <div class="servicio-card__title">${s.titulo}</div>
        <p class="servicio-card__text">${s.texto}</p>
      </div>`);
  });

  // POR QUE
  const beneficios = CONFIG.beneficios || [
    { titulo: 'Rapidez garantizada',    desc: 'Llegamos en menos de 1 hora en urgencias.' },
    { titulo: 'Presupuesto sin coste',  desc: 'Visita y valoración siempre gratuita.' },
    { titulo: 'Trabajo con garantía',   desc: 'Todos nuestros trabajos incluyen garantía escrita.' },
    { titulo: 'Precio justo',           desc: 'Sin sorpresas. El precio acordado es el precio final.' },
  ];
  document.getElementById('porque-title').textContent = '¿Por qué confiar en ' + CONFIG.negocio + '?';
  const pi = document.getElementById('porque-items');
  beneficios.forEach(b => {
    pi.insertAdjacentHTML('beforeend', `
      <div class="porque-item">
        <div class="porque-item__check">
          <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div class="porque-item__text">
          <strong>${b.titulo}</strong>
          <span>${b.desc}</span>
        </div>
      </div>`);
  });
  setHref('porque-cta', `tel:${strip(CONFIG.telefono)}`);

  // RESEÑAS
  const rg = document.getElementById('resenas-grid');
  CONFIG.resenas.forEach(r => {
    const iniciales = r.nombre.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    rg.insertAdjacentHTML('beforeend', `
      <div class="resena-card">
        <div class="resena-card__stars">${'★'.repeat(r.estrella)}${'☆'.repeat(5 - r.estrella)}</div>
        <p class="resena-card__texto">"${r.texto}"</p>
        <div class="resena-card__footer">
          <div class="resena-card__avatar">${iniciales}</div>
          <div>
            <div class="resena-card__nombre">${r.nombre}</div>
            <div class="resena-card__via">Cliente verificado</div>
          </div>
        </div>
      </div>`);
  });

  // CTA FINAL
  document.getElementById('cta-title').textContent = '¿Necesitas un ' + CONFIG.tipoNegocio + ' de confianza?';
  document.getElementById('cta-sub').textContent   = CONFIG.slogan;
  setHref('cta-tel', `tel:${strip(CONFIG.telefono)}`);
  document.getElementById('cta-tel').insertAdjacentHTML('afterbegin', phoneIcon().outerHTML + ' ');
  setHref('cta-wa', waUrl());
  document.getElementById('cta-email').textContent = CONFIG.email;

  // FOOTER
  document.getElementById('footer-logo').textContent = CONFIG.negocio;
  document.getElementById('footer-copy').textContent = `© ${new Date().getFullYear()} ${CONFIG.negocio}`;
  document.getElementById('footer-city').textContent = CONFIG.ciudad;

  // NAV sticky shade
  window.addEventListener('scroll', () => {
    document.getElementById('nav').style.boxShadow =
      window.scrollY > 10 ? '0 2px 16px rgba(0,0,0,.08)' : 'none';
  });

  // ── helpers ──────────────────────────────────
  function setHref(id, href) { const el = document.getElementById(id); if (el) el.href = href; }
  function strip(t) { return t.replace(/\s/g, ''); }
  function waUrl() { return `https://wa.me/${CONFIG.whatsapp}?text=Hola%2C%20necesito%20un%20presupuesto`; }

  function phoneIcon() {
    const ns = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(ns, 'svg');
    s.setAttribute('width','18'); s.setAttribute('height','18');
    s.setAttribute('fill','none'); s.setAttribute('stroke','currentColor');
    s.setAttribute('stroke-width','2'); s.setAttribute('viewBox','0 0 24 24');
    s.innerHTML = '<path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.86 9.67 19.73 19.73 0 01.79 1.12 2 2 0 012.78 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.06 6.06l1.08-1.08a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>';
    return s;
  }

  function defaultIcon() {
    return `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
  }

  function darken(hex, amt) {
    const n = parseInt(hex.replace('#',''), 16);
    const r = Math.max(0, (n >> 16) - amt);
    const g = Math.max(0, ((n >> 8) & 0xff) - amt);
    const b = Math.max(0, (n & 0xff) - amt);
    return '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join('');
  }

  function hexAlpha(hex, a) {
    const n = parseInt(hex.replace('#',''), 16);
    return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`;
  }

})();
