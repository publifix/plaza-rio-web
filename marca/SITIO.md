# Plaza Rio — Especificación del sitio v1 (estilo, secciones y textos)

> Para adjuntar al proyecto de Claude Code junto a `BRAND.md`. `BRAND.md` manda en colores, tipografía, logo y fotos; este archivo manda en estructura, estilo de página y textos. Versión para revisión: doc "Plaza Rio · Estilo, secciones y textos del sitio v1".
> Fecha: 10 dic 2026. Estado: v1 pendiente de revisión con Rafa y el cliente.

## Reglas para implementar

- Sitio estático de **una sola página** con anclas, más `/aviso-de-privacidad`, `/gracias` y `/404`.
- Español de México, de **usted**, sin emojis. `lang="es-MX"`.
- Todo texto marcado **[por confirmar]** va en una constante de configuración (p. ej. `site.config`) y **no se renderiza** si el valor está vacío: se oculta la frase o el elemento completo. Nunca publicar el marcador.
- Contacto (WhatsApp, teléfono, correo), dominio y razón social bloquean la publicación.
- La plaza solo se muestra con fotos/video **reales** de dron. Las fotos de `marca/fotos-stock/` son planos cerrados de apoyo y nunca llevan texto que las ubique en la plaza.
- Primero móvil. Lighthouse ≥ 90 en móvil. `prefers-reduced-motion` desactiva animaciones y video.

## Estilo: "Blanco costero"

Luminoso, ordenado y sobrio, como la plaza hoy: blanca, con arcos y cerca del mar. Solidez de inversión (azul, orden, datos claros) sin verse corporativo ni frío (arena, personas, curvas).

Tres firmas visuales:

1. **El arco.** Las fotos de apoyo se recortan con la parte superior en medio punto (`border-radius: 999px 999px 20px 20px` o `clip-path`), eco de los arcos y la cúpula reales.
2. **La ola de la O.** El remolino de la O de RIO (isotipo) como trazo fino azul-brisa para separar secciones o subrayar un dato. Nunca como patrón de fondo.
3. **Realidad primero.** Dron real a sangre completa en hero y ubicación.

| Elemento | Decisión |
| --- | --- |
| Fondos | Blanco base; arena en secciones alternas; azul-profundo en banda de datos y footer; azul-rio en el cierre. Sin degradados. |
| Color de acción | Azul-rio en botones y enlaces. Sol solo en etiqueta "Disponible" y en el botón del cierre. |
| Titulares | Josefin Sans MAYÚSCULAS en hero y títulos de sección; altas y bajas en subtítulos. Eyebrow azul-rio sobre cada título. |
| Texto | DM Sans 17 px, 60–70 caracteres por línea, párrafos de 2–3 líneas. |
| Fotos reales | Dron a sangre completa (hero, ubicación), cielo corregido. Overlay azul-profundo al 45% bajo el texto del hero. |
| Fotos de apoyo | En arco, radio 20 px abajo, máximo una por bloque. |
| Íconos | Línea 1.5 px, azul-rio, Lucide o Phosphor. |
| Movimiento | Fade + 16 px al entrar en viewport, 400 ms. Video del hero sin audio, loop, con póster. |
| Ritmo | 80 px entre secciones (48 px móvil). Contenido máx. 1200 px. |
| Móvil | Botón flotante de WhatsApp abajo a la derecha. |

No usar: carruseles automáticos, pop-ups, contadores animados, stock de centros comerciales, logos de locatarios en baja resolución.

## Arquitectura

| # | Bloque | Ancla | Fondo | Imagen | CTA |
| --- | --- | --- | --- | --- | --- |
| 0 | Navegación fija | — | Blanco | Logo color | Agendar visita (primario) |
| 1 | Hero | #inicio | Video/foto dron | DJI_0292 / clip DJI_0282 | Ver espacios disponibles + Escribir por WhatsApp |
| 2 | Banda de datos | — | Azul-profundo | — | — |
| 3 | La plaza | #la-plaza | Blanco | Dron fachada DJI_0294 | — |
| 4 | Por qué abrir aquí | #por-que | Arena | `06-negocio-local` en arco | — |
| 5 | Sus vecinos | #vecinos | Blanco | — (nombres en texto) | — |
| 6 | Espacios en renta | #espacios | Azul-bruma | `01-emprendedora-cafe` en arco | Consultar disponibilidad |
| 7 | Ubicación | #ubicacion | Blanco | Google Maps embebido + dron DJI_0292 | Cómo llegar |
| 8 | Cómo rentar | #proceso | Arena | — | Agendar visita |
| 9 | Preguntas frecuentes | #preguntas | Blanco | — | — |
| 10 | Cierre y contacto | #contacto | Azul-rio | `07-papa-hijo-manos` o `10-pago-mostrador` en arco | Formulario + WhatsApp (botón sol) |
| 11 | Footer | — | Azul-profundo | Logo negativo | — |

- "Agendar visita" y "Consultar disponibilidad" llevan a `#contacto`.
- Las fotos de dron aún no están en el proyecto: descargar del Drive "Drone Plaza rio" (carpeta 101MEDIA), corregir cielo/color y exportar WebP 2560/1920/960. Mientras tanto, usar un placeholder gris claro, **no** una foto de stock.
- Medición: GA4 o Plausible con eventos `whatsapp_click`, `phone_click`, `form_submit`, `directions_click`.

## Textos

### 0. Navegación

- Logo → `#inicio`, alt "Plaza Rio"
- Enlaces: La plaza · Por qué aquí · Espacios · Ubicación · Contacto
- Botón: **Agendar visita**
- WhatsApp flotante (móvil), texto prellenado: "Hola, me interesa rentar un local en Plaza Rio. Mi giro es: "

### 1. Hero

- Eyebrow: LOCALES EN RENTA · BOCA DEL RÍO
- H1: **ABRA SU NEGOCIO EN EL CORAZÓN DE BOCA DEL RÍO**
- Texto: En el camino diario entre Veracruz y la Riviera Veracruzana. Servicios y comercios que atraen clientes todos los días.
- Botón primario: **Ver espacios disponibles** → `#espacios`
- Botón secundario: **Escribir por WhatsApp**

### 2. Banda de datos

| Dato | Texto pequeño |
| --- | --- |
| Desde 2008 | En operación en Boca del Río |
| 8 carriles | Frente amplio al Blvd. Miguel Alemán |
| 24 horas | Vigilancia y circuito cerrado |
| Estacionamiento | Exclusivo para clientes |

Opcionales cuando se confirmen (sustituyen columnas 2 y 4): **[00] locales**, **[00,000] visitantes al mes**.

### 3. La plaza

- Eyebrow: LA PLAZA
- H2: **El centro comercial y financiero de Boca del Río**
- Texto 1: Plaza Rio abrió en 2008 como un centro comercial exprés: se llega, se resuelve y se sigue con el día. Hoy reúne sucursales bancarias, farmacia, paquetería, panadería, tecnología y servicios en un mismo lugar, con estacionamiento propio y entrada directa desde el boulevard.
- Texto 2: Por eso la gente de la zona la tiene ubicada como el lugar donde se hacen los pendientes. Ese hábito es lo que un negocio nuevo aprovecha desde el primer día.
- Dato opcional: Terreno de **[14,600 o 13,724] m²** [por confirmar].
- Alt foto: "Vista aérea de la fachada de Plaza Rio sobre el Blvd. Miguel Alemán, Boca del Río"

### 4. Por qué abrir aquí

- Eyebrow: POR QUÉ AQUÍ
- H2: **Lo que su negocio encuentra en Plaza Rio**

| Ícono | Título | Texto |
| --- | --- | --- |
| route | Paso obligado | Quienes viven entre Alvarado, Medellín y Boca del Río pasan frente a la plaza para ir al trabajo, a la escuela o al centro. |
| users | Clientes que ya vienen | Los bancos y servicios atraen visitas durante toda la semana. Ese flujo pasa frente a su puerta. |
| eye | Se ve desde el boulevard | Frente amplio sobre un boulevard de 8 carriles con camellón. Su local se ve antes de que el cliente se estacione. |
| car | Estacionamiento propio | Estacionamiento exclusivo para los clientes de la plaza. Llegar y bajarse es fácil. |
| shield | Vigilancia 24 horas | Personal de seguridad día y noche y circuito cerrado que graba áreas comunes, de servicio y estacionamiento. |
| sparkles | Limpieza permanente | Personal de limpieza en áreas comunes y sanitarios, y recolección de basura inorgánica de los locales. |

### 5. Sus vecinos

- Eyebrow: SUS VECINOS
- H2: **Ya están aquí**
- Texto: Comparta la plaza con marcas que la gente conoce y visita seguido.
- Lista (nombres en texto, sin logos): Scotiabank · Banamex · BanBajío · Farmacias Benavides · DHL · Steren · Champlitte
- [validar antes de agregar: BBVA, Santander, Compartamos, Estafeta, Mapfre, Megacable, The Italian Coffee Company, Wing's Army, Tony Súper Papelerías]
- Nota pequeña: Las marcas mencionadas pertenecen a sus respectivos dueños.

### 6. Espacios en renta

- Eyebrow: ESPACIOS EN RENTA
- H2: **Un lugar para su próximo negocio**
- Texto: Tenemos locales para comercio, servicios y alimentos [giros por confirmar]. La disponibilidad cambia seguido, así que le compartimos las opciones del momento con medidas, ubicación dentro de la plaza y condiciones.
- Subtítulo: Funciona bien para
- Etiquetas (píldoras): Cafetería y alimentos para llevar · Servicios profesionales · Salud y bienestar · Telefonía y tecnología · Oficinas de atención a clientes · Comercio de conveniencia [validar con el cliente]
- Botón: **Consultar disponibilidad** → `#contacto`
- Preparar (oculto hasta tener inventario): componente de tarjeta "Local [A-12] · [00] m² · Planta baja · Disponible" + "Ver detalles →", alimentado por un JSON `locales.json`.
- Alt foto: "Emprendedora sonriendo detrás del mostrador de su cafetería"

### 7. Ubicación

- Eyebrow: UBICACIÓN
- H2: **En el boulevard que todos recorren**
- Dirección: Blvd. Miguel Alemán #3151, Zona Centro, 94293 Boca del Río, Ver.
- Puntos:
  - Frente directo al Blvd. Miguel Alemán, de 8 carriles con camellón.
  - Acceso posterior por la calle Las Antillas.
  - A menos de 1 km del Palacio Municipal y del centro de Boca del Río.
  - A unos minutos de la costera Blvd. Vicente Fox [y a unos 500 m de la playa, por confirmar].
- Zona de influencia: Boca del Río, Medellín de Bravo y Alvarado.
- Botón: **Cómo llegar** → `https://www.google.com/maps/dir/?api=1&destination=19.10691,-96.10525`

### 8. Cómo rentar

- Eyebrow: CÓMO RENTAR
- H2: **Rentar aquí es sencillo**

1. **Escríbanos.** Cuéntenos su giro y el tamaño que busca, por WhatsApp o con el formulario.
2. **Visite la plaza.** Le mostramos los espacios disponibles y resolvemos sus dudas en sitio.
3. **Reciba su propuesta.** Le enviamos condiciones y requisitos para que decida con calma.
4. **Abra su negocio.** Firmamos el contrato y le entregamos su local.

- Botón: **Agendar visita**

### 9. Preguntas frecuentes (acordeón)

- Eyebrow: PREGUNTAS FRECUENTES
- H2: **Lo que nos preguntan antes de rentar**

| Pregunta | Respuesta |
| --- | --- |
| ¿Qué tipo de negocios pueden rentar? | Comercio, servicios y alimentos, entre otros. Revisamos cada giro para cuidar la mezcla de la plaza. Pregúntenos por el suyo. |
| ¿Cuánto mide un local y cuánto cuesta la renta? | Depende del espacio disponible en ese momento. Escríbanos y le enviamos medidas y condiciones actuales. |
| ¿Hay estacionamiento para mis clientes? | Sí. La plaza tiene estacionamiento exclusivo para sus clientes [cajones y tarifa por confirmar]. |
| ¿Qué incluye el mantenimiento? | [Por confirmar] Vigilancia 24 horas, limpieza de áreas comunes y sanitarios, y recolección de basura inorgánica. |
| ¿Cuál es el horario de la plaza? | [Por confirmar] |
| ¿Cómo agendo una visita? | Por WhatsApp o con el formulario de esta página. Le respondemos [en menos de un día hábil]. |

Oculta hasta confirmar: "¿Rentan oficinas?" (torre Plaza Rio LF).

### 10. Cierre y contacto

- Eyebrow: CONTACTO
- H2: **¿Listo para abrir en Plaza Rio?**
- Texto: Díganos qué negocio tiene en mente y le compartimos los espacios disponibles. Sin compromiso.
- Formulario:
  - Nombre *
  - Teléfono o WhatsApp * (10 dígitos)
  - Correo electrónico
  - Giro del negocio * (Alimentos y bebidas / Servicios / Salud y bienestar / Comercio / Oficina / Otro)
  - Tamaño aproximado (Menos de 50 m² / 50 a 100 m² / Más de 100 m² / Aún no lo sé)
  - Mensaje (placeholder: "Cuéntenos un poco de su negocio")
  - Casilla *: Acepto el [aviso de privacidad](/aviso-de-privacidad)
  - Botón: **Enviar solicitud**
- Debajo: ¿Prefiere WhatsApp? Botón sol **WhatsApp 229 150 9970**. Teléfonos de oficina, clicables: 229 130 7456 · 229 130 7780.
- Errores: "Escriba su nombre." · "Escriba un teléfono de 10 dígitos." · "Elija el giro de su negocio." · "Acepte el aviso de privacidad para continuar."
- Envío: servicio de formularios estático (Formspree, Netlify Forms o similar) [destino por confirmar], con honeypot anti-spam.
- `/gracias`: **Gracias, [Nombre].** Recibimos su solicitud y le contactaremos pronto. Mientras tanto, puede escribirnos por WhatsApp. Botón: Volver al inicio.

### 11. Footer

- Logo negativo
- Plaza Rio · Centro comercial y financiero
- Blvd. Miguel Alemán #3151, Zona Centro, 94293 Boca del Río, Ver.
- Botón **WhatsApp 229 150 9970**
- Tel. 229 130 7456 · Tel. 229 130 7780 (clicables)
- [correo por confirmar] · Atención: [horario por confirmar]
- Aviso de privacidad
- © {año en curso} Plaza Rio. Las marcas mencionadas pertenecen a sus respectivos dueños.

### Páginas de servicio

- **404:** H1 "Esta página no existe". Texto: "Pero la plaza sí. Vuelva al inicio o escríbanos por WhatsApp." Botón: Volver al inicio.
- **Aviso de privacidad:** plantilla basada en la LFPDPPP con [razón social] y [domicilio] por confirmar; la revisa el abogado del cliente.

## SEO

| Página | Title | Meta description |
| --- | --- | --- |
| Inicio | Locales en renta en Boca del Río \| Plaza Rio | Rente un local en Plaza Rio, sobre el Blvd. Miguel Alemán en Boca del Río, Ver. Bancos, estacionamiento y vigilancia 24 h. Agende su visita. |
| Aviso de privacidad | Aviso de privacidad \| Plaza Rio | Conozca cómo Plaza Rio protege los datos personales que nos comparte. |
| Gracias | Solicitud recibida \| Plaza Rio | noindex |
| 404 | Página no encontrada \| Plaza Rio | noindex |

- Palabras clave: locales en renta Boca del Río · renta de local comercial en Veracruz · plaza comercial Boca del Río · local en Blvd. Miguel Alemán · centro comercial y financiero Boca del Río.
- Un solo H1 (hero); H2 por sección.
- JSON-LD `ShoppingCenter`: name "Plaza Rio", address (streetAddress "Blvd. Miguel Alemán 3151", addressLocality "Boca del Río", addressRegion "Veracruz", postalCode "94293", addressCountry "MX"), geo 19.10691 / -96.10525, url, image (dron), telephone y openingHours solo si están confirmados. Más `FAQPage` con las preguntas que tengan respuesta confirmada.
- Open Graph: og:title = title, og:description = meta, og:image 1200×630 (dron real + logo negativo), og:locale es_MX.
- Canonical, `sitemap.xml`, `robots.txt`, favicons de `marca/favicon/`, `theme-color` #283890.

## Datos de contacto confirmados (dic 2026)

- WhatsApp: 229 150 9970 (wa.me/522291509970)
- Teléfonos de oficina: 229 130 7456 y 229 130 7780

## Datos por confirmar

| Dato | Dónde | Si no llega |
| --- | --- | --- |
| Correo de arrendamiento | Contacto, footer | **Bloquea** publicación |
| Razón social y domicilio del responsable | Aviso de privacidad | **Bloquea** formulario |
| Dominio | SEO, canonical | **Bloquea** publicación |
| Fotos/video de dron procesados | Hero, La plaza, Ubicación | Placeholder neutro |
| Lista actual de vecinos | Sección 5 | Solo las 7 marcas vistas en nov 2026 |
| Superficie (14,600 vs 13,724 m²) | Sección 3 | Se omite |
| Número de locales | Banda de datos | Versión sin cifras |
| Afluencia actual (50,000/mes es de 2018) | Banda de datos | Versión sin cifras |
| Giros permitidos | Secciones 6 y 9 | Redacción genérica |
| Cajones y tarifa de estacionamiento | FAQ | Se omite la cifra |
| Qué incluye el mantenimiento | FAQ | Se quita la pregunta |
| Horario de plaza y atención | FAQ, footer, JSON-LD | Se omite |
| Distancia a la playa (~500 m) | Ubicación | Se omite |
| Oficinas en torre Plaza Rio LF | FAQ | No se menciona |
| Inventario de locales y plano | Sección 6 | "Consultar disponibilidad" |
