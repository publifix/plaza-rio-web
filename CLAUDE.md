# Plaza Rio · instrucciones para Claude

- `marca/BRAND.md` y `marca/SITIO.md` son la fuente de verdad: no inventar textos, colores ni cifras. Si chocan con las skills (UI/UX Pro Max, Impeccable), gana la marca: los eyebrows y DM Sans son decisión del cliente.
- Español de México, de usted, sin emojis. Cifras con separador de miles.
- Dato sin confirmar → `src/site.config.ts`, vacío = no se renderiza. Nunca publicar marcadores como "por confirmar".
- La plaza solo se muestra con fotos reales (dron o a nivel de piso, sin edición generativa); las fotos de `public/img/` son planos cerrados de apoyo y nunca se rotulan como Plaza Rio.
- Excepción (decisión del cliente, dic 2026): los arcos de apoyo (`FotoArco`) pueden llevar imágenes de ambiente generadas en ElevenLabs a partir de fotos reales de la plaza (`public/img/ambiente-*`). Nunca como foto principal de la plaza (portada, La plaza, Ubicación) ni rotuladas como Plaza Rio.
- El sitio no usa video (decisión del cliente, dic 2026, sustituye el video del hero de SITIO.md). Portada: foto a nivel de piso Osmo Action 0196, con un recorte 16:10 y otro vertical para móvil.
- Fotos de dron: los originales no van al repo; solo versiones WebP en `public/img/dron-*` (2560 px portada, 1600 px las demás, más 960 px).
- El remolino de la O solo vive dentro del logo y del favicon: no usarlo como trazo decorativo ni separador (decisión del cliente, dic 2026, sustituye la "firma 2" de SITIO.md).
- Rutas internas siempre con `url()` de `src/lib/utils.ts` (el sitio vive bajo `/plaza-rio-web`).
- Brochure comercial: `npm run brochure` regenera `public/brochure-comercial-plaza-rio.pdf` (pieza editorial 16:9 en `brochure/`, con los textos y fotos del sitio pero diseño propio, no capturas del sitio). Regenerarlo al cambiar textos, datos o fotos.
