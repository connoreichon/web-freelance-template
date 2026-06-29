const CONFIG = {

  negocio:      "Fontanería Martínez",
  tipoNegocio:  "fontanero",           // para el CTA: "¿Necesitas un fontanero de confianza?"
  slogan:       "Urgencias 24h · Presupuesto gratis · Sin sorpresas",
  descripcion:  "Más de 15 años solucionando averías en Madrid. Rápidos, limpios y con garantía escrita en cada trabajo.",
  telefono:     "612 345 678",
  whatsapp:     "34612345678",
  email:        "info@fontaneriamartinez.es",
  ciudad:       "Madrid",
  zona:         "Madrid y alrededores",
  colorPrimario:"#1a56db",

  stats: [
    { num: "+15",  label: "Años de experiencia"    },
    { num: "+800", label: "Clientes satisfechos"   },
    { num: "1h",   label: "Tiempo de respuesta"    },
    { num: "100%", label: "Trabajos con garantía"  },
  ],

  servicios: [
    {
      svg: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      titulo: "Averías urgentes",
      texto:  "Atendemos en menos de 1 hora en toda la zona de Madrid, los 365 días del año.",
    },
    {
      svg: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`,
      titulo: "Instalaciones",
      texto:  "Baños, cocinas, calefacción y climatización. Instalamos con todos los permisos.",
    },
    {
      svg: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S6.29 6.75 5 5.3c-1.29 1.45-2.29 2.67-2.29 6.95 0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0014 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 01-11.91 4.97"/></svg>`,
      titulo: "Detección de fugas",
      texto:  "Localizamos fugas ocultas sin obras innecesarias. Tecnología de última generación.",
    },
    {
      svg: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
      titulo: "Reformas de baño",
      texto:  "Reformas integrales con materiales de calidad y plazo de entrega garantizado.",
    },
    {
      svg: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
      titulo: "Calefacción",
      texto:  "Mantenimiento y reparación de calderas de gas, gasoil y calefacción central.",
    },
    {
      svg: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`,
      titulo: "Presupuesto gratis",
      texto:  "Visita y valoración sin coste ni compromiso. Respondemos en el mismo día.",
    },
  ],

  beneficios: [
    { titulo: "Respuesta en menos de 1 hora",  desc: "Para urgencias, llegamos rápido sin costes extra de desplazamiento." },
    { titulo: "Presupuesto siempre gratuito",   desc: "La visita y valoración no tienen ningún coste." },
    { titulo: "Garantía escrita en cada obra",  desc: "Firmamos la garantía del trabajo realizado." },
    { titulo: "Precio fijo sin sorpresas",       desc: "El precio acordado antes de empezar no cambia." },
  ],

  resenas: [
    { nombre: "Ana García",   estrella: 5, texto: "Vinieron en menos de 40 minutos, arreglaron la fuga y dejaron todo limpio. No podría pedir más." },
    { nombre: "Carlos Ruiz",  estrella: 5, texto: "Presupuesto claro, trabajo impecable y precio muy justo. Totalmente recomendables." },
    { nombre: "María López",  estrella: 5, texto: "Cambiaron toda la instalación del baño en dos días. Profesionales de verdad." },
  ],

  metaTitle:       "Fontanería Martínez — Fontanero urgente 24h en Madrid",
  metaDescription: "Fontanero en Madrid con más de 15 años de experiencia. Averías, instalaciones y reformas. Presupuesto gratis. Respuesta en 1 hora.",
};
