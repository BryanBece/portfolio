# BBPstudio Portfolio

Portfolio personal de Bryan Becerra construido con Astro, optimizado para Cloudflare Pages.

## Stack

- Astro
- Content Collections (Markdown) para los casos de proyectos
- Deploy estatico en Cloudflare Pages

## Rutas principales

- `/portfolio` (espanol por defecto)
- `/portfolio/en` (ingles)
- `/` redirige a `/portfolio` por `public/_redirects`

## Desarrollo local

```bash
npm install
npm run dev
```

## Build y preview

```bash
npm run build
npm run preview
```

## Deploy en Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Node recomendado: `20+`

La redireccion principal `bbpstudio.com -> bbpstudio.com/portfolio` esta definida en `public/_redirects`.
