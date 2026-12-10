# plaza-rio-web

Sitio informativo de Plaza Rio para potenciales locatarios: una sola página con anclas, más `/aviso-de-privacidad`, `/gracias` y `/404`. Astro, sitio estático, publicado en GitHub Pages: <https://publifix.github.io/plaza-rio-web/>.

## Fuente de verdad

- `marca/BRAND.md`: colores, tipografía, logo, fotos.
- `marca/SITIO.md`: estructura, estilo de página y textos finales.

## Trabajar

```bash
npm install
npm run dev      # http://localhost:4321/plaza-rio-web/
npm run build    # genera dist/ y avisa qué datos bloquean la publicación
```

Cada push a `main` publica en GitHub Pages (`.github/workflows/deploy.yml`).

## Datos por confirmar

Todo dato pendiente vive en `src/site.config.ts`. Un valor vacío no se renderiza: se oculta la frase o el elemento. Al llenar WhatsApp, teléfono, correo, razón social, domicilio y destino del formulario, aparecen solos los botones y textos que dependen de ellos.

- Fotos de dron: exportar WebP `-960`, `-1920`, `-2560` en `public/img/` y poner la ruta base en `medios`.
- Inventario de locales: `src/data/locales.json` (las tarjetas aparecen cuando hay elementos).
- Dominio propio: cambiar `SITE` y `BASE` en `astro.config.mjs`.

## Estructura

```
marca/                 paquete de marca completo (no se publica)
public/                favicons, logo/, img/ (lo que se sirve tal cual)
src/site.config.ts     datos por confirmar
src/components/        una sección por archivo, en el orden de SITIO.md
src/pages/             index, aviso-de-privacidad, gracias, 404, robots.txt
src/styles/            tokens.css (marca) y global.css
```
