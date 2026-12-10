# Plaza Rio · instrucciones para Claude

- `marca/BRAND.md` y `marca/SITIO.md` son la fuente de verdad: no inventar textos, colores ni cifras. Si chocan con las skills (UI/UX Pro Max, Impeccable), gana la marca: los eyebrows y DM Sans son decisión del cliente.
- Español de México, de usted, sin emojis. Cifras con separador de miles.
- Dato sin confirmar → `src/site.config.ts`, vacío = no se renderiza. Nunca publicar marcadores como "por confirmar".
- La plaza solo se muestra con fotos reales de dron; las fotos de `public/img/` son planos cerrados de apoyo y nunca se rotulan como Plaza Rio.
- Rutas internas siempre con `url()` de `src/lib/utils.ts` (el sitio vive bajo `/plaza-rio-web`).
