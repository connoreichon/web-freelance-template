// Aplica CONFIG al DOM — no tocar si solo cambias config.js

(function () {
  // Colores dinámicos desde config
  const root = document.documentElement;
  root.style.setProperty('--c-primary',   CONFIG.colorPrimario);
  root.style.setProperty('--c-primary-d', darken(CONFIG.colorPrimario, 20));

  // SEO
  document.getElementById('meta-title').textContent = CONFIG.metaTitle;
  document.getElementById('meta-desc').setAttribute('content', CONFIG.metaDescription);
  document.getElementById('meta-keys').setAttribute('content', CONFIG.metaKeywords);

  // NAV
  document.getElementById('nav-logo').textContent = CONFIG.negocio;
  setTel('nav-tel', CONFIG.telefono);

  // HERO
  document.getElementById('hero-ciudad').textContent = `📍 ${CONFIG.zona}`;
  document.getElementById('hero-title').textContent  = CONFIG.negocio;
  document.getElementById('hero-sub').textContent    = CONFIG.descripcion;
  setTel('hero-tel', CONFIG.telefono);
  setWa('hero-wa', CONFIG.whatsapp);

  // SERVICIOS
  const grid = document.getElementById('servicios-grid');
  CONFIG.servicios.forEach(s => {
    grid.insertAdjacentHTML('beforeend', `
      <div class="servicio-card">
        <div class="servicio-card__icon">${s.icono}</div>
        <div class="servicio-card__title">${s.titulo}</div>
        <p   class="servicio-card__text">${s.texto}</p>
      </div>`);
  });

  // POR QUE
  setTel('porque-tel', CONFIG.telefono);
  document.getElementById('porque-icon').textContent = CONFIG.servicios[0]?.icono ?? '🔧';

  // RESEÑAS
  const rGrid = document.getElementById('resenas-grid');
  CONFIG.resenas.forEach(r => {
    rGrid.insertAdjacentHTML('beforeend', `
      <div class="resena-card">
        <div class="resena-card__stars">${'★'.repeat(r.estrella)}${'☆'.repeat(5 - r.estrella)}</div>
        <p class="resena-card__texto">"${r.texto}"</p>
        <span class="resena-card__nombre">— ${r.nombre}</span>
      </div>`);
  });

  // CONTACTO
  document.getElementById('contacto-title').textContent = `¿Necesitas ${CONFIG.negocio}?`;
  document.getElementById('contacto-sub').textContent   = CONFIG.slogan;
  setTel('contacto-tel', CONFIG.telefono);
  setWa('contacto-wa',   CONFIG.whatsapp);
  document.getElementById('contacto-email').textContent = CONFIG.email;

  // FOOTER
  document.getElementById('footer-nombre').textContent = `© ${new Date().getFullYear()} ${CONFIG.negocio}`;
  document.getElementById('footer-ciudad').textContent = CONFIG.ciudad;

  // ── helpers ──────────────────────────────────────────────
  function setTel(id, tel) {
    const el = document.getElementById(id);
    if (!el) return;
    el.href        = `tel:${tel.replace(/\s/g, '')}`;
    el.textContent = tel;
  }

  function setWa(id, numero) {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = `https://wa.me/${numero}?text=Hola%2C%20necesito%20un%20presupuesto`;
    el.textContent = '💬 WhatsApp';
  }

  function darken(hex, pct) {
    const n = parseInt(hex.replace('#',''), 16);
    const r = Math.max(0, (n >> 16) - pct);
    const g = Math.max(0, ((n >> 8) & 0xff) - pct);
    const b = Math.max(0, (n & 0xff) - pct);
    return `rgb(${r},${g},${b})`;
  }
})();
