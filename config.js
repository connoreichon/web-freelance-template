// ============================================================
//  CONFIGURACION DEL CLIENTE — edita solo este archivo
//  para adaptar la web a cualquier negocio
// ============================================================

const CONFIG = {

  // --- IDENTIDAD ---
  negocio: "Fontanería Martínez",
  slogan: "Urgencias 24h · Presupuesto sin compromiso",
  descripcion: "Más de 15 años solucionando averías en Madrid y alrededores. Rápidos, limpios y de confianza.",
  telefono: "612 345 678",
  whatsapp: "34612345678",   // sin + ni espacios
  email: "contacto@fontaneriamartinez.es",
  ciudad: "Madrid",
  zona: "Madrid y alrededores",

  // --- COLOR DE MARCA (un color principal, el resto se genera automáticamente) ---
  colorPrimario: "#1a73e8",  // azul fontanero — cambia a #e84c1a para naranja electricista, etc.

  // --- SERVICIOS (máximo 6) ---
  servicios: [
    { icono: "🚿", titulo: "Averías urgentes",     texto: "Atención en menos de 1 hora en toda la zona de Madrid." },
    { icono: "🔧", titulo: "Instalaciones",         texto: "Baños, cocinas, calefacción y climatización." },
    { icono: "🚰", titulo: "Tuberías",              texto: "Detección y reparación de fugas sin obras innecesarias." },
    { icono: "🌡️", titulo: "Calefacción",           texto: "Mantenimiento y reparación de calderas de todas las marcas." },
    { icono: "🏗️", titulo: "Reformas",              texto: "Reformas integrales de baño y cocina con garantía." },
    { icono: "📋", titulo: "Presupuesto gratis",    texto: "Visita y presupuesto sin coste ni compromiso." },
  ],

  // --- RESEÑAS (pon 3, parecen reales incluso si son de ejemplo) ---
  resenas: [
    { nombre: "Ana García",    estrella: 5, texto: "Vinieron en 40 minutos, solucionaron la fuga y dejaron todo limpio. 10 de 10." },
    { nombre: "Carlos Ruiz",   estrella: 5, texto: "Presupuesto justo y trabajo impecable. Los recomiendo sin dudarlo." },
    { nombre: "María López",   estrella: 5, texto: "Muy profesionales. Repararon la caldera en una sola visita." },
  ],

  // --- SEO ---
  metaTitle:       "Fontanería Martínez — Fontanero 24h en Madrid",
  metaDescription: "Fontanero urgente en Madrid. Averías, instalaciones y reformas. Presupuesto gratuito. Llama ahora.",
  metaKeywords:    "fontanero madrid, fontanero urgente, averías fontanería, reparación tuberías madrid",

  // --- REDES SOCIALES (deja vacío "" si no tiene) ---
  facebook:  "",
  instagram: "",
  google:    "",   // enlace a reseñas de Google

};
