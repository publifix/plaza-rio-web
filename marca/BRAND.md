# Plaza Rio — Guía de marca para el código del sitio (v1)

> Documento para adjuntar al proyecto de Claude Code. Resume las decisiones de marca que el sitio debe respetar. Fuente visual: `Plaza-Rio-Manual-de-marca-v1.pdf`. Archivos en la carpeta `marca/` del proyecto.

## Contexto

- **Qué es:** sitio web 100% informativo de Plaza Rio, plaza comercial en Blvd. Miguel Alemán #3151, 94293 Boca del Río, Veracruz (19.10691, -96.10525).
- **Para quién:** potenciales locatarios (emprendedores y marcas que evalúan rentar un local). Meta: visitas agendadas y contactos (WhatsApp / formulario).
- **Idioma:** español de México, de **usted**, tono cercano y directo. Sin emojis. Cifras con separador de miles.
- **Regla de datos:** no publicar cifras sin confirmar (metros, número de locales, afluencia). Usar marcadores claros (`00 m²`, "por confirmar") hasta tener el dato.

## Logotipo

| Archivo (`marca/logo/svg/`) | Uso |
| --- | --- |
| `plazario-logo-color.svg` | Principal. PLAZA #231F20 + RIO #283890 sobre blanco, arena o azul-bruma. Header del sitio. |
| `plazario-logo-negativo.svg` | PLAZA blanco + RIO #AEB9EE sobre azul-profundo o fotos oscuras. Footer. |
| `plazario-logo-negro.svg` / `-azul.svg` / `-blanco.svg` | Monocromáticos para casos de una tinta. |
| `marca/isotipo/svg/plazario-isotipo-*.svg` | "RIO" con remolino. Solo donde el logo completo no cabe. |

- PNG transparentes en 600/1200/2400 px en `marca/logo/png/`.
- Proporción del logo ≈ 3.43 : 1. Ancho mínimo 120 px (isotipo 24 px). Área de protección = altura de la "I" de RIO.
- No deformar, no recolorear, no agregar sombras, no colocar sobre fotos saturadas.
- Usar el SVG inline o `<img>` con `alt="Plaza Rio"`.

## Color (tokens)

```css
:root {
  --azul-rio: #283890;      /* marca: botones primarios, enlaces, énfasis */
  --azul-profundo: #1A2463; /* secciones oscuras, footer, hover de primario */
  --azul-brisa: #7D8DDB;    /* acentos SOLO sobre azul-profundo */
  --azul-bruma: #E8ECF8;    /* fondos de tarjetas informativas */
  --carbon: #231F20;        /* texto principal */
  --piedra: #625E66;        /* texto secundario */
  --arena: #F6F2EA;         /* fondo cálido alterno de sección */
  --blanco: #FFFFFF;        /* fondo base */
  --sol: #F2A93B;           /* acento puntual (p. ej. "Disponible"); texto carbon encima */
}
```

- Proporción en pantalla: ~60% blanco/arena, ~30% azules, sol < 5%.
- Contrastes verificados (AA): blanco/azul-rio 10.2:1, blanco/azul-profundo 14.2:1, carbon/blanco 16.3:1, piedra/blanco 6.3:1, carbon/sol 8.2:1, azul-brisa/azul-profundo 4.5:1.
- Sin degradados decorativos ni sombras pesadas; separar secciones por cambio de fondo.
- Archivo listo: `marca/tokens.css` (y `marca/tokens.json`).

## Tipografía

- **Titulares:** Josefin Sans (300, 400, 600, 700). **Texto:** DM Sans (400, 500, 700, 400 itálica). Google Fonts, licencia OFL. TTF en `marca/tipografia/` (convertir a woff2 o usar Google Fonts / `@fontsource`).
- `--font-display: "Josefin Sans", "Century Gothic", system-ui, sans-serif;`
- `--font-sans: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;`

| Estilo | Familia / peso | Tamaño escritorio | Notas |
| --- | --- | --- | --- |
| display | Josefin 300 | 64px / 1.0 | MAYÚSCULAS, letter-spacing .02em (hero) |
| h1 | Josefin 400 | 48px / 1.05 | MAYÚSCULAS |
| h2 | Josefin 600 | 34px / 1.15 | altas y bajas |
| h3 | Josefin 600 | 24px / 1.25 | |
| eyebrow | Josefin 600 | 14px | MAYÚSCULAS, letter-spacing .16em, color azul-rio |
| lead | DM Sans 400 | 20px / 1.55 | |
| body | DM Sans 400 | 17px / 1.6 | |
| small | DM Sans 400 | 14px / 1.5 | |
| button | DM Sans 500 | 16px / 1 | |

En móvil reducir display a ~34–40px y h2 a ~28px (usar `clamp()`).

## Espaciado y forma

- Escala: 4, 8, 16, 24, 40, 80 px (`--space-1/2/4/6/10/20`). Secciones separadas 80px en escritorio, ~48px en móvil.
- Radios: `--radius-sm` 4px (inputs), `--radius-md` 8px (botones, tarjetas), `--radius-lg` 20px (fotos y bloques grandes), `--radius-full` 9999px (píldoras/etiquetas, eco de la O del logo).

## Componentes base

- **Botón primario:** fondo azul-rio, texto blanco, radio 8px, padding 13×22, hover azul-profundo. Un solo primario por bloque.
- **Botón secundario:** contorno 2px azul-rio, texto azul-rio, fondo transparente.
- **Botón acento:** fondo sol, texto carbon (CTA de cierre, p. ej. "Agendar visita").
- **Etiqueta de estado:** píldora; "Disponible" = sol/carbon, "Ocupado" = #E3E6EF/piedra.
- **Tarjeta de local:** fondo blanco, borde 1px #DADDE6, radio 8px; nombre en Josefin 600, metros y planta en piedra, enlace "Ver detalles →" en azul-rio.
- **Inputs:** fondo blanco, borde 1px #CFD3DE, radio 4px; foco con anillo azul-rio.
- **Sección oscura:** fondo azul-profundo, títulos blancos, acentos azul-brisa, texto secundario #AEB9EE.

## Look & feel (estructura sugerida de la home)

1. **Nav** blanca: logo color a la izquierda; links (La plaza, Locales, Ubicación, Contacto); botón primario "Agendar visita".
2. **Hero** sobre fondo arena: eyebrow "Locales en renta · Boca del Río", display en mayúsculas, lead, CTA primario "Ver locales disponibles" + secundario "Escribir por WhatsApp". Foto de apoyo a la derecha con desvanecido hacia arena.
3. **Banda de datos** en azul-profundo (4 columnas: ubicación, locales, estacionamiento, zona). Solo datos confirmados.
4. **Locales disponibles:** rejilla de tarjetas con etiqueta de estado.
5. **Ubicación:** Google Maps embebido + foto REAL de dron (DJI_0292 del Drive) + dirección.
6. **Cierre:** banda azul-rio con "¿Listo para abrir su negocio?" y botón acento.
7. **Footer** azul-profundo con logo negativo.

## Fotografía

**Selección vigente** (`marca/fotos-stock/`, JPG 2560×1440 y WebP 1920/960 en `web/`):

| Archivo | Uso recomendado |
| --- | --- |
| `01-emprendedora-cafe` | **Hero principal.** Tercio izquierdo libre para texto. |
| `06-negocio-local` | Sección "por qué abrir aquí" / beneficios. |
| `07-papa-hijo-manos` | Comunidad, familias, hero móvil. |
| `08-jovenes-helado` | Ambiente, entretenimiento, público joven. |
| `10-pago-mostrador` | Comercio diario, flujo de clientes. |
| `09-entrega-llaves` | Reserva; usar solo si hace falta (no convenció del todo). |

**Reglas:**
- Fotos de apoyo **siempre en plano cerrado**: personas, manos, gestos; fondo desenfocado sin lugar reconocible.
- **Nunca** usar imágenes con arquitectura, pasillos, calles o paisajes que no sean los reales: darían una idea falsa de la plaza o de Veracruz. Nunca rotular una foto generada como "Plaza Rio".
- La plaza (fachada, accesos, ubicación) se muestra **solo con fotos reales** (dron 4K del Drive; mejor toma DJI_0292). Las fotos a pie de piso tienen ojo de pez: corregir antes de usar.
- Formato web: WebP, `loading="lazy"` excepto el hero, `alt` descriptivo en español.

## Favicons y webclips

Archivos en `marca/favicon/` → copiar a la raíz pública del sitio:

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#283890">
```

Incluye `favicon-16x16.png`, `favicon-32x32.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `maskable-512x512.png`.

## Pendientes conocidos

- El logo es una reconstrucción vectorial (no el .ai original de 2015).
- El color `sol` es propuesta nueva, no viene del logo.
- Datos del inmueble por confirmar: terreno (14,600 vs 13,724 m²), número de locales, afluencia (el dato de 50,000/mes es de 2018).
- Falta imagen para compartir en redes (Open Graph 1200×630); se arma con foto real + logo cuando se defina la portada.
