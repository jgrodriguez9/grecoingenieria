# Sitio web de Greco Ingeniería y Proyectos

Sitio estático bilingüe (español en `/`, inglés en `/en/`) hecho con **Astro** y **Tailwind CSS v4**.

## Uso

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/ localmente
```

Requiere Node 20 o superior. `dist/` se puede publicar en Netlify, Vercel o Cloudflare Pages.

## Estructura

| Carpeta | Qué contiene |
| --- | --- |
| `src/data/site.ts` | Datos de la empresa (NAP, WhatsApp, correo, año de fundación) |
| `src/data/services.ts` | 12 servicios (7 principales + 5 especialidades), textos ES/EN, FAQ y normativa |
| `src/data/projects.ts` | 34 proyectos tomados de los CV 2018 y 2025 |
| `src/data/places.ts` | Sectores (hoteles, residencial, comercial, oficinas) y ciudades (Cancún, Riviera Maya, Los Cabos) |
| `src/data/posts.ts` + `src/pages/blog/` | Artículos del blog (solo español) |
| `src/views/` | Plantillas de cada tipo de página, compartidas por ambos idiomas |
| `src/pages/` | Rutas. Español en la raíz, inglés en `en/` |
| `src/lib/schema.ts` | JSON-LD: Organization/GeneralContractor, Service, FAQPage, BreadcrumbList, Article |
| `src/assets/img/` | Imágenes extraídas de los CV (Astro las convierte a WebP y genera srcset) |
| `public/` | Logo, favicon, imagen OG, `robots.txt`, `llms.txt` |

Para agregar un proyecto o servicio basta con añadir un objeto en el archivo de datos; las páginas ES y EN, el sitemap y los enlaces internos se generan solos.

## SEO incluido

- Un solo H1 por página con servicio + ciudad, jerarquía H2/H3 sin saltos.
- Title ≤ 60 caracteres y meta description ≤ 165 en todas las páginas.
- Canonical, hreflang (es-MX, en, x-default), Open Graph y Twitter Card.
- Sitemap automático (`/sitemap-index.xml`) con alternates de idioma.
- Schema JSON-LD por tipo de página.
- Migas de pan, enlazado interno servicio ↔ proyecto ↔ ciudad ↔ sector.
- Lighthouse móvil en la portada: Rendimiento 100, Accesibilidad 100, Buenas prácticas 96, SEO 100.

## Pendientes antes de publicar

- [ ] Registrar el dominio y cambiar `SITE_URL` en `astro.config.mjs`, `public/robots.txt` y `public/llms.txt` (hoy dice `www.grecoingenieria.com`).
- [ ] Correo con dominio propio en `src/data/site.ts` (hoy usa el correo de Prodigy del CV).
- [ ] Fotos reales en mejor resolución: las del CV son pequeñas y algunos proyectos usan solo un recuadro con el nombre.
- [ ] Confirmar el año de fundación: se tomó 2009 del RFC (GIP090603PP5).
- [ ] Confirmar ubicación del JW Marriott y de Residencial Madera 1 (el CV no la indica).
- [ ] Revisar el aviso de privacidad con un abogado.
- [ ] Alta en Google Search Console y, cuando se pueda, Google Business Profile.
