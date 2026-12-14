// ============================================================
//   CONSULTORÍA & ASESORÍA — datos.js
//   ÚNICO archivo que hay que editar para cambiar precios,
//   eventos, boletín vigente y datos de pago.
// ============================================================

window.CYA = {

  // ── Contacto y pagos (sin pasarela) ──────────────────────
  // El cliente paga por transferencia y envía el comprobante por WhatsApp.
  // Si dejas un campo vacío (""), no se muestra en la página de compra.
  pago: {
    whatsapp: "573043420425",             // sin + ni espacios
    correo: "isaiasuji@gmail.com",
    llaveBreB: "1192815522",                         // EDITA: tu llave Bre-B (ej. @cyafinanciero)
    nequi: "",                             // EDITA: número Nequi, si aplica
    titular: "Isaías Urazán J.",
    qr: ""                                 // EDITA: ruta a una imagen de tu QR, ej. "assets/img/qr.png"
  },

  // ── Boletín del Bolsillo (gratis) ────────────────────────
  // Cada mes: sube el PDF a assets/docs/ y cambia estos datos.
  boletin: {
    mes: "Noviembre 2026",
    edicion: 2,
    archivo: "assets/docs/Boletin_del_Bolsillo_Noviembre_2026.pdf",
    paginas: ["assets/img/boletin-nov-p-1.jpg", "assets/img/boletin-nov-p-2.jpg", "assets/img/boletin-nov-p-3.jpg", "assets/img/boletin-nov-p-4.jpg"],
    disponibleHasta: "2027-01-10",         // fecha en que llega la siguiente edición
    adelanto: [
      { cifra: "6,62%", texto: "inflación anual: la más alta desde julio de 2024" },
      { cifra: "29,27%", texto: "tasa de usura de diciembre: cuánto te cuesta diferir" },
      { cifra: "20 dic", texto: "plazo de la prima: cómo repartirla antes de que llegue" }
    ]
  },

  // ── Productos de pago ────────────────────────────────────
  // id: lo usa la página de compra (comprar.html?p=ID)
  productos: {
    "cfo-externo": {
      nombre: "Ensayo «Por qué cierran las pymes colombianas (y cómo evitarlo)» · Ed. Nov 2026",
      tipo: "PDF premium · 20 páginas",
      precio: 39900,                       // EDITA: precio en pesos
      precioAntes: 0,                      // 0 = no mostrar precio tachado
      entrega: "Recibes el PDF por correo o WhatsApp en menos de 24 horas después de confirmar el pago.",
      imagen: "assets/img/cfo-p-01.jpg"
    },
    "evento-preventa": {
      // La oferta de lanzamiento venció el 30 nov 2026; este id se conserva para enlaces viejos.
      nombre: "Entrada · Conferencia «Tu dinero, tus reglas»",
      tipo: "Evento presencial · 4 horas · pausa para refrigerio",
      precio: 100000,                      // EDITA: precio de temporada
      precioAntes: 0,                      // 0 = no mostrar precio tachado
      entrega: "Recibes tu entrada con código QR por WhatsApp en menos de 24 horas después de confirmar el pago.",
      imagen: "assets/img/perfil-400.jpg"
    },
    "evento-general": {
      nombre: "Entrada · Conferencia «Tu dinero, tus reglas»",
      tipo: "Evento presencial · 4 horas · pausa para refrigerio",
      precio: 100000,                      // EDITA: precio de temporada
      precioAntes: 0,
      entrega: "Recibes tu entrada con código QR por WhatsApp en menos de 24 horas después de confirmar el pago.",
      imagen: "assets/img/perfil-400.jpg"
    }
  },

  // ── Próximo evento ───────────────────────────────────────
  evento: {
    titulo: "Tu dinero, tus reglas",
    subtitulo: "Conferencia de finanzas personales para construir riqueza y tranquilidad",
    fechaISO: "2026-12-19T16:00:00-05:00", // EDITA: fecha y hora de inicio (hora Colombia)
    fechaTexto: "Sábado 19 de diciembre de 2026 · 4:00 p. m. – 8:00 p. m.",
    lugar: "Pereira · lugar por confirmar (te lo enviamos al confirmar tu entrada)",
    cupos: 50,                             // EDITA: cupos totales
    cuposVendidos: 36,                     // EDITA a mano a medida que vendas
    preventaHasta: "2026-11-30",           // EDITA: fin de la preventa
    // Videos: archivo = ruta del MP4 en assets/video/ (ej. "assets/video/tdtr-1.mp4"), portada = imagen JPG opcional.
    // También acepta url (enlace embed de YouTube). Vacío = muestra "Próximamente".
    videos: [
      { titulo: "Lo que te llevas esa tarde", archivo: "assets/video/tdtr-1.mp4", portada: "assets/img/tdtr-1-portada.jpg" },
      { titulo: "Tus extractos, tu plan", archivo: "assets/video/tdtr-2.mp4", portada: "assets/img/tdtr-2-portada.jpg" },
      { titulo: "Algo así no había pasado en Pereira", archivo: "assets/video/tdtr-3.mp4", portada: "assets/img/tdtr-3-portada.jpg" }
    ]
  }
};
