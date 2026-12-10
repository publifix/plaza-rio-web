/**
 * Plaza Rio · configuración del sitio
 *
 * Todo dato marcado [por confirmar] en marca/SITIO.md vive aquí.
 * Regla: un valor vacío ('' o null) NO se renderiza: se oculta la frase o el
 * elemento completo. Nunca escriba aquí un marcador como "por confirmar".
 *
 * Los datos marcados "BLOQUEA" impiden publicar el sitio real. Mientras falten,
 * `astro build` imprime un aviso (ver `bloqueosDePublicacion` al final).
 */

export const site = {
  nombre: 'Plaza Rio',
  descripcionCorta: 'Centro comercial y financiero',

  /** Dominio definitivo (BLOQUEA). Mientras tanto se publica en GitHub Pages. */
  dominio: '',

  contacto: {
    /** WhatsApp de arrendamiento, 10 dígitos, p. ej. '2291234567' (BLOQUEA). */
    whatsapp: '',
    /** Teléfono de arrendamiento, 10 dígitos (BLOQUEA). */
    telefono: '',
    /** Correo de arrendamiento (BLOQUEA). */
    correo: '',
    /** Horario de atención, texto libre, p. ej. 'lunes a viernes de 9:00 a 18:00 h'. */
    horarioAtencion: '',
    /** Tiempo de respuesta, p. ej. 'en menos de un día hábil'. Se usa en preguntas frecuentes. */
    tiempoRespuesta: '',
    /** Texto prellenado del mensaje de WhatsApp (SITIO.md §0). */
    mensajeWhatsapp: 'Hola, me interesa rentar un local en Plaza Rio. Mi giro es: ',
  },

  direccion: {
    calle: 'Blvd. Miguel Alemán #3151',
    calleSchema: 'Blvd. Miguel Alemán 3151',
    colonia: 'Zona Centro',
    cp: '94293',
    ciudad: 'Boca del Río',
    estadoCorto: 'Ver.',
    estado: 'Veracruz',
    pais: 'MX',
    lat: 19.10691,
    lng: -96.10525,
  },

  legal: {
    /** Razón social del responsable de los datos (BLOQUEA el formulario). */
    razonSocial: '',
    /** Domicilio del responsable para el aviso de privacidad (BLOQUEA el formulario). */
    domicilio: '',
    /** Correo para ejercer derechos ARCO. Si está vacío se usa contacto.correo. */
    correoArco: '',
  },

  plaza: {
    /** Superficie del terreno en m², p. ej. 14600 o 13724. Vacío = se omite. */
    terrenoM2: null as number | null,
    /** Número de locales. Si existe, sustituye la columna 2 de la banda de datos. */
    numeroLocales: null as number | null,
    /** Visitantes al mes, dato actual (el de 50,000 es de 2018). Sustituye la columna 4. */
    visitantesMes: null as number | null,
    /** Cajones y tarifa de estacionamiento, frase corta, p. ej. '120 cajones, sin costo'. */
    estacionamientoDetalle: '',
    /** Qué incluye el mantenimiento. Vacío = se quita la pregunta. */
    mantenimiento: '',
    /** Horario de la plaza. Vacío = se quita la pregunta y se omite en el footer/JSON-LD. */
    horarioPlaza: '',
    /** Horario en formato schema.org, p. ej. ['Mo-Sa 08:00-21:00']. */
    horarioSchema: [] as string[],
    /** Distancia a la playa, p. ej. 'unos 500 m'. Vacío = se omite. */
    distanciaPlaya: '',
    /** Giros permitidos confirmados, p. ej. 'comercio, servicios y alimentos'. Vacío = redacción genérica. */
    giros: '',
    /** Mostrar la pregunta "¿Rentan oficinas?" (torre Plaza Rio LF). */
    rentanOficinas: false,
    respuestaOficinas: '',
  },

  /** Vecinos confirmados (vistos en nov 2026). Agregar solo marcas validadas. */
  vecinos: [
    'Scotiabank',
    'Banamex',
    'BanBajío',
    'Farmacias Benavides',
    'DHL',
    'Steren',
    'Champlitte',
  ],

  /** Giros sugeridos para las etiquetas de la sección Espacios. Validar con el cliente. */
  girosSugeridos: [
    'Cafetería y alimentos para llevar',
    'Servicios profesionales',
    'Salud y bienestar',
    'Telefonía y tecnología',
    'Oficinas de atención a clientes',
    'Comercio de conveniencia',
  ],

  formulario: {
    /**
     * URL de envío (Formspree, Netlify Forms o similar), p. ej.
     * 'https://formspree.io/f/xxxxxxx'. Vacío = el formulario no envía.
     */
    endpoint: '',
  },

  medios: {
    /** Foto de dron del hero (DJI_0292), ruta dentro de public/, p. ej. 'img/dron-0292'. Sin extensión: se esperan -960/-1920/-2560.webp */
    heroDron: '',
    /** Clip de video del hero (DJI_0282), ruta dentro de public/, p. ej. 'video/hero.mp4'. */
    heroVideo: '',
    /** Foto de dron de la fachada (DJI_0294) para "La plaza". */
    fachadaDron: '',
    /** Foto de dron para "Ubicación" (DJI_0292). */
    ubicacionDron: '',
    /** Imagen Open Graph 1200×630 (dron real + logo negativo), ruta dentro de public/. */
    ogImage: '',
  },

  analitica: {
    /** 'plausible' | 'ga4' | '' */
    proveedor: '' as '' | 'plausible' | 'ga4',
    /** Dominio para Plausible o ID de medición para GA4 (G-XXXXXXX). */
    id: '',
  },
};

export type Site = typeof site;

/** Datos que bloquean la publicación (SITIO.md, "Datos por confirmar"). */
export function bloqueosDePublicacion(): string[] {
  const faltan: string[] = [];
  if (!site.contacto.whatsapp) faltan.push('WhatsApp de arrendamiento');
  if (!site.contacto.telefono) faltan.push('Teléfono de arrendamiento');
  if (!site.contacto.correo) faltan.push('Correo de arrendamiento');
  if (!site.dominio) faltan.push('Dominio definitivo');
  if (!site.legal.razonSocial) faltan.push('Razón social (aviso de privacidad)');
  if (!site.legal.domicilio) faltan.push('Domicilio del responsable (aviso de privacidad)');
  if (!site.formulario.endpoint) faltan.push('Destino del formulario');
  return faltan;
}
