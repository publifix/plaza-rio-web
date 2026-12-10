/**
 * Plaza Rio · brochure comercial en láminas 16:9 → public/brochure-plaza-rio.pdf
 *
 * Uso: npm run brochure (necesita Playwright con Chromium instalado)
 *
 * Textos: los mismos del sitio (marca/SITIO.md). Datos de contacto, dirección,
 * vecinos y giros salen de src/site.config.ts; un dato vacío no se imprime.
 * Fotos: las mismas WebP de public/img (reales de la plaza y ambiente-*).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site } from '../src/site.config.ts';

const require = createRequire(import.meta.url);
const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const archivo = (p) => pathToFileURL(resolve(raiz, p)).href;
// En data URL para poder recomprimirlas en un canvas sin que el origen file:// lo bloquee.
const img = (nombre) =>
  `data:image/webp;base64,${readFileSync(resolve(raiz, `public/img/${nombre}.webp`)).toString('base64')}`;

// ---------- utilidades ----------
const icono = (nombre, size = 40) => {
  const raw = readFileSync(resolve(raiz, `node_modules/lucide-static/icons/${nombre}.svg`), 'utf8');
  const interior = raw
    .replace(/<!--.*?-->/gs, '')
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '');
  return `<svg class="icono" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${interior}</svg>`;
};
const logo = (variante) =>
  readFileSync(resolve(raiz, `marca/logo/svg/plazario-logo-${variante}.svg`), 'utf8').replace(
    /<svg /,
    '<svg class="logo" ',
  );
const tel = (d) => `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;

const { contacto, direccion, plaza } = site;
const direccionCompleta = `${direccion.calle}, ${direccion.colonia}, ${direccion.cp} ${direccion.ciudad}, ${direccion.estadoCorto}`;
const wa = contacto.whatsapp
  ? `https://wa.me/52${contacto.whatsapp}?text=${encodeURIComponent(contacto.mensajeWhatsapp)}`
  : '';
const mapa = `https://www.google.com/maps/dir/?api=1&destination=${direccion.lat},${direccion.lng}`;
const cifra = (n) => n.toLocaleString('es-MX');

const datos = [
  { dato: 'Desde 2008', texto: 'En operación en Boca del Río' },
  plaza.numeroLocales
    ? { dato: `${cifra(plaza.numeroLocales)} locales`, texto: '' }
    : { dato: '8 carriles', texto: 'Frente amplio al Blvd. Miguel Alemán' },
  { dato: '24 horas', texto: 'Vigilancia y circuito cerrado' },
  plaza.visitantesMes
    ? { dato: cifra(plaza.visitantesMes), texto: 'Visitantes al mes' }
    : { dato: 'Estacionamiento', texto: 'Exclusivo para clientes' },
];

const razones = [
  ['route', 'Paso obligado', 'Quienes viven entre Alvarado, Medellín y Boca del Río pasan frente a la plaza para ir al trabajo, a la escuela o al centro.'],
  ['users', 'Clientes que ya vienen', 'Los bancos y servicios atraen visitas durante toda la semana. Ese flujo pasa frente a su puerta.'],
  ['eye', 'Se ve desde el boulevard', 'Frente amplio sobre un boulevard de 8 carriles con camellón. Su local se ve antes de que el cliente se estacione.'],
  ['car', 'Estacionamiento propio', 'Estacionamiento exclusivo para los clientes de la plaza. Llegar y bajarse es fácil.'],
  ['shield', 'Vigilancia 24 horas', 'Personal de seguridad día y noche y circuito cerrado que graba áreas comunes, de servicio y estacionamiento.'],
  ['sparkles', 'Limpieza permanente', 'Personal de limpieza en áreas comunes y sanitarios, y recolección de basura inorgánica de los locales.'],
];

const pasos = [
  ['Escríbanos.', 'Cuéntenos su giro y el tamaño que busca, por WhatsApp o con el formulario del sitio.'],
  ['Visite la plaza.', 'Le mostramos los espacios disponibles y resolvemos sus dudas en sitio.'],
  ['Reciba su propuesta.', 'Le enviamos condiciones y requisitos para que decida con calma.'],
  ['Abra su negocio.', 'Firmamos el contrato y le entregamos su local.'],
];

const puntosUbicacion = [
  'Frente directo al Blvd. Miguel Alemán, de 8 carriles con camellón.',
  'Acceso posterior por la calle Las Antillas.',
  'A menos de 1 km del Palacio Municipal y del centro de Boca del Río.',
  `A unos minutos de la costera Blvd. Vicente Fox${plaza.distanciaPlaya ? ` y a ${plaza.distanciaPlaya} de la playa` : ''}.`,
];

const textoEspacios = plaza.giros
  ? `Tenemos locales para ${plaza.giros}.`
  : 'Tenemos locales para comercio, servicios y alimentos.';

const total = 8;
const pie = (n, oscuro = false) => `
  <footer class="pie${oscuro ? ' pie--oscuro' : ''}">
    <span>Plaza Rio · Locales en renta en Boca del Río</span>
    <span>${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>
  </footer>`;

// ---------- láminas ----------
const laminas = [
  // 1 · Portada
  `<section class="lamina portada">
    <img class="sangre" src="${img('piso-0196-ancha-2560')}" alt="" style="object-position:50% 50%">
    <div class="velo"></div>
    <div class="portada__contenido">
      <div class="portada__logo">${logo('negativo')}</div>
      <div>
        <p class="eyebrow eyebrow--claro">Locales en renta · Boca del Río</p>
        <h1 class="display">Abra su negocio<br>en el corazón de<br>Boca del Río</h1>
        <p class="lead lead--claro">En el camino diario entre Veracruz y la Riviera Veracruzana. Servicios y comercios que atraen clientes todos los días.</p>
      </div>
      <p class="portada__tipo">Brochure comercial</p>
    </div>
  </section>`,

  // 2 · La plaza + datos
  `<section class="lamina plaza fondo-blanco">
    <div class="plaza__texto">
      <p class="eyebrow">La plaza</p>
      <h2 class="h1">El centro comercial y financiero de Boca del Río</h2>
      <p class="cuerpo">Plaza Rio abrió en 2008 como un centro comercial exprés: se llega, se resuelve y se sigue con el día. Hoy reúne sucursales bancarias, farmacia, paquetería, panadería, tecnología y servicios en un mismo lugar, con estacionamiento propio y entrada directa desde el boulevard.</p>
      <p class="cuerpo">Por eso la gente de la zona la tiene ubicada como el lugar donde se hacen los pendientes. Ese hábito es lo que un negocio nuevo aprovecha desde el primer día.</p>
      ${plaza.terrenoM2 ? `<p class="cuerpo">Terreno de <strong>${cifra(plaza.terrenoM2)} m²</strong>.</p>` : ''}
    </div>
    <img class="plaza__foto" src="${img('dron-0299-1600')}" alt="">
    <dl class="banda">
      ${datos.map((d) => `<div><dt>${d.dato}</dt>${d.texto ? `<dd>${d.texto}</dd>` : ''}</div>`).join('')}
    </dl>
    ${pie(2, true)}
  </section>`,

  // 3 · Por qué aquí
  `<section class="lamina porque fondo-arena">
    <div class="porque__intro">
      <p class="eyebrow">Por qué aquí</p>
      <h2 class="h1">Lo que su negocio encuentra en Plaza Rio</h2>
      <img class="arco porque__foto" src="${img('ambiente-familia-1920')}" alt="">
    </div>
    <ul class="razones">
      ${razones.map(([i, t, x]) => `<li>${icono(i)}<h3 class="h3">${t}</h3><p class="cuerpo">${x}</p></li>`).join('')}
    </ul>
    ${pie(3)}
  </section>`,

  // 4 · Sus vecinos
  `<section class="lamina vecinos fondo-blanco">
    <img class="vecinos__foto" src="${img('piso-0196-ancha-2560')}" alt="" style="object-position:78% 50%">
    <div class="vecinos__texto">
      <p class="eyebrow">Sus vecinos</p>
      <h2 class="h1">Ya están aquí</h2>
      <p class="lead">Comparta la plaza con marcas que la gente conoce y visita seguido.</p>
      <ul class="marcas">${site.vecinos.map((v) => `<li>${v}</li>`).join('')}</ul>
      <p class="nota">Las marcas mencionadas pertenecen a sus respectivos dueños.</p>
    </div>
    ${pie(4)}
  </section>`,

  // 5 · Espacios en renta
  `<section class="lamina espacios fondo-bruma">
    <div class="espacios__texto">
      <p class="eyebrow">Espacios en renta</p>
      <h2 class="h1">Un lugar para su próximo negocio</h2>
      <p class="lead">${textoEspacios} La disponibilidad cambia seguido, así que le compartimos las opciones del momento con medidas, ubicación dentro de la plaza y condiciones.</p>
      <h3 class="h3">Funciona bien para</h3>
      <ul class="pildoras">${site.girosSugeridos.map((g) => `<li>${g}</li>`).join('')}</ul>
      ${wa ? `<a class="boton" href="${wa}">Consultar disponibilidad</a>` : ''}
    </div>
    <img class="arco espacios__foto" src="${img('ambiente-cafe-1920')}" alt="">
    ${pie(5)}
  </section>`,

  // 6 · Ubicación
  `<section class="lamina ubicacion fondo-blanco">
    <img class="ubicacion__foto" src="${img('dron-0289-1600')}" alt="" style="object-position:50% 55%">
    <div class="ubicacion__texto">
      <p class="eyebrow">Ubicación</p>
      <h2 class="h1">En el boulevard que todos recorren</h2>
      <p class="direccion">${icono('map-pin', 32)}<span>${direccionCompleta}</span></p>
      <ul class="puntos">${puntosUbicacion.map((p) => `<li>${p}</li>`).join('')}</ul>
      <p class="cuerpo"><strong>Zona de influencia:</strong> Boca del Río, Medellín de Bravo y Alvarado.</p>
      <a class="enlace" href="${mapa}">${icono('navigation', 26)}Cómo llegar</a>
    </div>
    ${pie(6)}
  </section>`,

  // 7 · Cómo rentar
  `<section class="lamina proceso fondo-arena">
    <div class="proceso__texto">
      <p class="eyebrow">Cómo rentar</p>
      <h2 class="h1">Rentar aquí es sencillo</h2>
      <ol class="pasos">
        ${pasos.map(([t, x], i) => `<li><span class="pasos__numero">${i + 1}</span><div><h3 class="h3">${t}</h3><p class="cuerpo">${x}</p></div></li>`).join('')}
      </ol>
    </div>
    <img class="arco proceso__foto" src="${img('ambiente-local-1920')}" alt="">
    ${pie(7)}
  </section>`,

  // 8 · Contacto
  `<section class="lamina cierre fondo-rio">
    <div class="cierre__texto">
      <p class="eyebrow eyebrow--claro">Contacto</p>
      <h2 class="display display--cierre">¿Listo para abrir en Plaza Rio?</h2>
      <p class="lead lead--claro">Díganos qué negocio tiene en mente y le compartimos los espacios disponibles. Sin compromiso.</p>
      <div class="cierre__acciones">
        ${wa ? `<a class="boton boton--sol" href="${wa}">${icono('message-circle', 30)}WhatsApp ${tel(contacto.whatsapp)}</a>` : ''}
        ${contacto.telefonos.length ? `<p class="telefonos">${icono('phone', 28)}<span>Oficina: ${contacto.telefonos.map((t) => `<a href="tel:+52${t}">${tel(t)}</a>`).join(' · ')}</span></p>` : ''}
        ${contacto.correo ? `<p class="telefonos"><a href="mailto:${contacto.correo}">${contacto.correo}</a></p>` : ''}
      </div>
    </div>
    <div class="cierre__marca">
      ${logo('negativo')}
      <p>${site.descripcionCorta}</p>
      <p><a href="${mapa}">${direccionCompleta}</a></p>
      ${contacto.horarioAtencion ? `<p>Atención: ${contacto.horarioAtencion}</p>` : ''}
    </div>
    ${pie(8, true)}
  </section>`,
];

const fuentes = [
  ['Josefin Sans', 300, 'JosefinSans-300'],
  ['Josefin Sans', 400, 'JosefinSans-400'],
  ['Josefin Sans', 600, 'JosefinSans-600'],
  ['Josefin Sans', 700, 'JosefinSans-700'],
  ['DM Sans', 400, 'DMSans-400'],
  ['DM Sans', 500, 'DMSans-500'],
  ['DM Sans', 700, 'DMSans-700'],
]
  .map(([f, w, a]) => `@font-face{font-family:"${f}";font-weight:${w};src:url("${archivo(`marca/tipografia/${a}.ttf`)}")}`)
  .join('\n');

const html = `<!doctype html>
<html lang="es-MX"><head><meta charset="utf-8"><title>Plaza Rio · Brochure comercial</title>
<style>
${fuentes}
${readFileSync(resolve(raiz, 'brochure/estilos.css'), 'utf8')}
</style></head>
<body>${laminas.join('\n')}</body></html>`;

mkdirSync(resolve(raiz, 'brochure/.build'), { recursive: true });
const htmlPath = resolve(raiz, 'brochure/.build/brochure.html');
writeFileSync(htmlPath, html);

const { chromium } = require('playwright');
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1920, height: 1080 } });
await pagina.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
await pagina.evaluate(() => document.fonts.ready);

// Las WebP se incrustarían sin pérdida (PDF de decenas de MB): se pasan a JPEG
// al tamaño en que se imprimen (2×), que Chromium incrusta tal cual.
await pagina.evaluate(async () => {
  for (const im of document.querySelectorAll('img')) {
    await im.decode();
    const r = im.getBoundingClientRect();
    const escala = Math.min(1, (Math.max(r.width, r.height) * 1.5) / Math.max(im.naturalWidth, im.naturalHeight) * Math.max(im.naturalWidth / r.width, im.naturalHeight / r.height));
    const w = Math.round(im.naturalWidth * Math.min(1, escala)), h = Math.round(im.naturalHeight * Math.min(1, escala));
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(im, 0, 0, w, h);
    im.src = c.toDataURL('image/jpeg', 0.82);
    await im.decode();
  }
});

if (process.argv.includes('--png')) {
  const n = await pagina.locator('.lamina').count();
  for (let i = 0; i < n; i++) {
    await pagina.locator('.lamina').nth(i).screenshot({ path: resolve(raiz, `brochure/.build/lamina-${i + 1}.png`) });
  }
}

const salida = resolve(raiz, 'public/brochure-plaza-rio.pdf');
await pagina.pdf({ path: salida, width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
await navegador.close();
console.log(`Brochure listo: ${salida}`);
