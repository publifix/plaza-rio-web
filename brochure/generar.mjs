/**
 * Plaza Rio · Brochure comercial (láminas 16:9, pieza editorial propia)
 * → public/brochure-comercial-plaza-rio.pdf
 *
 * Uso: npm run brochure (necesita Playwright con Chromium instalado)
 *      npm run brochure -- --png   también deja cada lámina en brochure/.build/
 *
 * Textos: los del sitio (marca/SITIO.md); no se inventan frases ni cifras.
 * Contacto, dirección, vecinos, giros y datos de la plaza salen de
 * src/site.config.ts: un dato vacío no se imprime.
 * Fotos: las WebP de public/img. Las de ambiente (ambiente-*) solo van en arco
 * y nunca con pie de foto que las ubique en la plaza (CLAUDE.md).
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
const logo = (variante, clase = 'logo') =>
  readFileSync(resolve(raiz, `marca/logo/svg/plazario-logo-${variante}.svg`), 'utf8').replace(
    /<svg /,
    `<svg class="${clase}" `,
  );
const tel = (d) => `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
const cifra = (n) => n.toLocaleString('es-MX');

const { contacto, direccion, plaza } = site;
const wa = contacto.whatsapp
  ? `https://wa.me/52${contacto.whatsapp}?text=${encodeURIComponent(contacto.mensajeWhatsapp)}`
  : '';
const mapa = `https://www.google.com/maps/dir/?api=1&destination=${direccion.lat},${direccion.lng}`;

// ---------- contenido ----------
const datos = [
  { cifra: '2008', antes: 'Desde', texto: 'En operación en Boca del Río' },
  plaza.numeroLocales
    ? { cifra: cifra(plaza.numeroLocales), antes: '', texto: 'Locales' }
    : { cifra: '8', antes: '', texto: 'Carriles: frente amplio al Blvd. Miguel Alemán' },
  { cifra: '24', antes: '', texto: 'Horas de vigilancia y circuito cerrado' },
  plaza.visitantesMes
    ? { cifra: cifra(plaza.visitantesMes), antes: '', texto: 'Visitantes al mes' }
    : null,
].filter(Boolean);

const razones = [
  ['Paso obligado', 'Quienes viven entre Alvarado, Medellín y Boca del Río pasan frente a la plaza para ir al trabajo, a la escuela o al centro.'],
  ['Clientes que ya vienen', 'Los bancos y servicios atraen visitas durante toda la semana. Ese flujo pasa frente a su puerta.'],
  ['Se ve desde el boulevard', 'Frente amplio sobre un boulevard de 8 carriles con camellón. Su local se ve antes de que el cliente se estacione.'],
  ['Estacionamiento propio', 'Estacionamiento exclusivo para los clientes de la plaza. Llegar y bajarse es fácil.'],
  ['Vigilancia 24 horas', 'Personal de seguridad día y noche y circuito cerrado que graba áreas comunes, de servicio y estacionamiento.'],
  ['Limpieza permanente', 'Personal de limpieza en áreas comunes y sanitarios, y recolección de basura inorgánica de los locales.'],
];

const pasos = [
  ['Escríbanos', 'Cuéntenos su giro y el tamaño que busca, por WhatsApp o por teléfono.'],
  ['Visite la plaza', 'Le mostramos los espacios disponibles y resolvemos sus dudas en sitio.'],
  ['Reciba su propuesta', 'Le enviamos condiciones y requisitos para que decida con calma.'],
  ['Abra su negocio', 'Firmamos el contrato y le entregamos su local.'],
];

const puntos = [
  'Frente directo al Blvd. Miguel Alemán, de 8 carriles con camellón.',
  'Acceso posterior por la calle Las Antillas.',
  'A menos de 1 km del Palacio Municipal y del centro de Boca del Río.',
  `A unos minutos de la costera Blvd. Vicente Fox${plaza.distanciaPlaya ? ` y a ${plaza.distanciaPlaya} de la playa` : ''}.`,
];

const giros = plaza.giros ? plaza.giros : 'comercio, servicios y alimentos';

// ---------- piezas comunes ----------
const total = 9;
const n2 = (n) => String(n).padStart(2, '0');
/** Encabezado corrido y folio: número de capítulo + nombre, como en una revista. */
const marco = (n, capitulo, tono = '') => `
  <header class="corrido ${tono}"><span class="corrido__num">${n2(n)}</span><span>${capitulo}</span></header>
  <footer class="folio ${tono}"><span>Plaza Rio · Brochure comercial</span><span class="folio__num">${n2(n)}<i>/${n2(total)}</i></span></footer>`;

// ---------- láminas ----------
const laminas = [
  // 1 · Portada
  `<section class="lamina portada">
    <div class="portada__texto">
      ${logo('color', 'logo portada__logo')}
      <h1 class="portada__titulo">Locales<br>en renta</h1>
      <p class="portada__lugar">Boca del Río, Veracruz</p>
      <p class="portada__lead">Abra su negocio en el corazón de Boca del Río, en el camino diario entre Veracruz y la Riviera Veracruzana.</p>
      <p class="portada__tipo">Brochure comercial</p>
    </div>
    <div class="portada__arco"><img src="${img('piso-0196-ancha-2560')}" alt=""></div>
    <span class="portada__sol" aria-hidden="true"></span>
  </section>`,

  // 2 · La plaza
  `<section class="lamina plaza">
    <figure class="plaza__foto">
      <img src="${img('dron-0299-1600')}" alt="">
      <figcaption>Plaza Rio desde el aire: portales, arcos y cúpula.</figcaption>
    </figure>
    <div class="plaza__texto">
      <p class="cita">Se llega,<br>se resuelve<br>y se sigue<br>con el día.</p>
      <div class="plaza__prosa">
        <p><strong>El centro comercial y financiero de Boca del Río.</strong> Plaza Rio abrió en 2008 como un centro comercial exprés. Hoy reúne sucursales bancarias, farmacia, paquetería, panadería, tecnología y servicios en un mismo lugar, con estacionamiento propio y entrada directa desde el boulevard.</p>
        <p>Por eso la gente de la zona la tiene ubicada como el lugar donde se hacen los pendientes. Ese hábito es lo que un negocio nuevo aprovecha desde el primer día.</p>
        ${plaza.terrenoM2 ? `<p>Terreno de <strong>${cifra(plaza.terrenoM2)} m²</strong>.</p>` : ''}
      </div>
    </div>
    ${marco(2, 'La plaza')}
  </section>`,

  // 3 · En datos
  `<section class="lamina datos">
    <h2 class="datos__titulo">Plaza Rio<br>en datos</h2>
    <dl class="cifras cifras--${datos.length}">
      ${datos
        .map(
          (d) => `<div class="cifra">
            <dt>${d.antes ? `<span class="cifra__antes">${d.antes}</span>` : ''}<span class="cifra__num">${d.cifra}</span></dt>
            <dd>${d.texto}</dd>
          </div>`,
        )
        .join('')}
    </dl>
    <p class="datos__nota"><span>Estacionamiento exclusivo</span> para los clientes de la plaza.</p>
    ${marco(3, 'En datos', 'sobre-oscuro')}
  </section>`,

  // 4 · Por qué aquí
  `<section class="lamina porque">
    <h2 class="titular">Lo que su negocio<br>encuentra en<br>Plaza Rio</h2>
    <ol class="razones">
      ${razones.map(([t, x], i) => `<li><span class="razones__num">${n2(i + 1)}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}
    </ol>
    <div class="arco porque__arco"><img src="${img('ambiente-familia-1920')}" alt=""></div>
    ${marco(4, 'Por qué aquí')}
  </section>`,

  // 5 · Sus vecinos
  `<section class="lamina vecinos">
    <div class="vecinos__cabeza">
      <h2 class="vecinos__titulo">Ya están<br>aquí</h2>
      <p class="vecinos__texto">Comparta la plaza con marcas que la gente conoce y visita seguido.</p>
    </div>
    <p class="marcas">${site.vecinos.map((v) => `<span>${v}</span>`).join(' <i>/</i> ')}</p>
    <figure class="vecinos__foto">
      <img src="${img('piso-0196-ancha-2560')}" alt="">
      <figcaption>Portales de Plaza Rio a nivel de calle.</figcaption>
    </figure>
    <p class="vecinos__legal">Las marcas mencionadas pertenecen a sus respectivos dueños.</p>
    ${marco(5, 'Sus vecinos')}
  </section>`,

  // 6 · Espacios en renta
  `<section class="lamina espacios">
    <div class="arco espacios__arco"><img src="${img('ambiente-cafe-1920')}" alt=""></div>
    <div class="espacios__texto">
      <h2 class="titular titular--claro">Un lugar para su próximo negocio</h2>
      <p class="espacios__lead">Tenemos locales para ${giros}. La disponibilidad cambia seguido, así que le compartimos las opciones del momento con medidas, ubicación dentro de la plaza y condiciones.</p>
      <p class="espacios__sub">Funciona bien para</p>
      <ul class="giros">${site.girosSugeridos.map((g) => `<li>${g}</li>`).join('')}</ul>
    </div>
    ${marco(6, 'Espacios en renta', 'sobre-oscuro')}
  </section>`,

  // 7 · Ubicación
  `<section class="lamina ubicacion">
    <figure class="ubicacion__foto">
      <img src="${img('dron-0289-1600')}" alt="">
      <figcaption>Plaza Rio sobre el Blvd. Miguel Alemán, con Boca del Río y el mar al fondo.</figcaption>
    </figure>
    <div class="ubicacion__panel">
      <h2 class="titular titular--claro">En el boulevard que todos recorren</h2>
      <p class="ubicacion__dir"><a href="${mapa}">${direccion.calle}<br>${direccion.colonia}, ${direccion.cp}<br>${direccion.ciudad}, ${direccion.estado}</a></p>
      <ul class="puntos">${puntos.map((p) => `<li>${p}</li>`).join('')}</ul>
      <p class="ubicacion__zona"><span>Zona de influencia</span>Boca del Río · Medellín de Bravo · Alvarado</p>
    </div>
    ${marco(7, 'Ubicación', 'sobre-oscuro')}
  </section>`,

  // 8 · Cómo rentar
  `<section class="lamina proceso">
    <h2 class="proceso__titulo">Rentar aquí<br>es sencillo</h2>
    <ol class="pasos">
      ${pasos.map(([t, x], i) => `<li><span class="pasos__num">${i + 1}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}
    </ol>
    ${marco(8, 'Cómo rentar')}
  </section>`,

  // 9 · Contacto (contraportada)
  `<section class="lamina cierre">
    <div class="arco cierre__arco"><img src="${img('ambiente-local-1920')}" alt=""></div>
    <div class="cierre__texto">
      <h2 class="cierre__titulo">¿Listo para abrir en Plaza Rio?</h2>
      <p class="cierre__lead">Díganos qué negocio tiene en mente y le compartimos los espacios disponibles. Sin compromiso.</p>
      ${wa ? `<a class="cierre__wa" href="${wa}"><span class="rotulo">WhatsApp</span><span class="cierre__numero">${tel(contacto.whatsapp)}</span></a>` : ''}
      <div class="cierre__datos">
        ${contacto.telefonos.length ? `<p><span class="rotulo">Oficina</span>${contacto.telefonos.map((t) => `<a href="tel:+52${t}">${tel(t)}</a>`).join('<br>')}</p>` : ''}
        ${contacto.correo ? `<p><span class="rotulo">Correo</span><a href="mailto:${contacto.correo}">${contacto.correo}</a></p>` : ''}
        <p><span class="rotulo">Dirección</span><a href="${mapa}">${direccion.calle}<br>${direccion.colonia}, ${direccion.cp}<br>${direccion.ciudad}, ${direccion.estadoCorto}</a></p>
        ${contacto.horarioAtencion ? `<p><span class="rotulo">Atención</span>${contacto.horarioAtencion}</p>` : ''}
      </div>
    </div>
    ${logo('negativo', 'logo cierre__logo')}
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
<html lang="es-MX"><head><meta charset="utf-8"><title>Brochure comercial Plaza Rio</title>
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

// Chromium incrustaría las WebP sin pérdida (PDF de decenas de MB): se pasan a
// JPEG, que incrusta tal cual.
await pagina.evaluate(async () => {
  for (const im of document.querySelectorAll('img')) {
    await im.decode();
    const c = document.createElement('canvas');
    c.width = im.naturalWidth;
    c.height = im.naturalHeight;
    c.getContext('2d').drawImage(im, 0, 0);
    im.src = c.toDataURL('image/jpeg', 0.84);
    await im.decode();
  }
});

if (process.argv.includes('--png')) {
  const laminasDom = pagina.locator('.lamina');
  const n = await laminasDom.count();
  for (let i = 0; i < n; i++) {
    await laminasDom.nth(i).screenshot({ path: resolve(raiz, `brochure/.build/lamina-${i + 1}.png`) });
  }
}

const salida = resolve(raiz, 'public/brochure-comercial-plaza-rio.pdf');
await pagina.pdf({ path: salida, width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
await navegador.close();
console.log(`Brochure listo: ${salida}`);
