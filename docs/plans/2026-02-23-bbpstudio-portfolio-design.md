# Diseno de Portfolio BBPstudio (Astro + Cloudflare)

Fecha: 2026-02-23  
Estado: Aprobado para implementacion

## 1) Objetivo del producto

Construir un portfolio personal orientado a conversion hibrida:

- Oportunidades laborales (reclutadores/empleadores)
- Clientes freelance/consultoria

El sitio publico principal sera `bbpstudio.com/portfolio`, con redireccion automatica desde `bbpstudio.com`.

## 2) Decisiones confirmadas

- Framework: Astro
- Hosting: Cloudflare Pages
- URL principal: `/portfolio`
- Redireccion: `/` -> `/portfolio` (301)
- Idioma: Espanol por defecto con opcion de cambiar a Ingles
- Proyectos: 3 casos completos (no grilla larga)
- Contenido: Astro Content Collections (Markdown)
- CTA principal: Email + WhatsApp

## 3) Enfoque de arquitectura

Se adopta enfoque "one-page + casos internos":

- Home de alto impacto en `/portfolio`
- Paginas de detalle para cada caso en `/portfolio/proyectos/[slug]`
- Pagina corta de perfil en `/portfolio/sobre-mi`
- Variante en ingles bajo `/portfolio/en` y rutas hijas equivalentes

Razon principal: maximiza claridad en 30 segundos sin perder profundidad tecnica para evaluacion profesional.

## 4) Estructura de informacion

### Home `/portfolio`

1. Hero
- Nombre + rol
- Propuesta de valor
- Metricas de impacto (`-35%` tiempo operativo, `+40%` rendimiento de consultas)
- CTA dobles: Email y WhatsApp

2. Que hago
- Power Apps (Canvas y Model-Driven)
- Power Automate
- Integraciones, APIs y plugins C#/.NET

3. Proyectos destacados
- 3 casos completos
- Problema, rol, solucion, stack, resultado medible

4. Sobre mi (resumido)
- Perfil profesional
- Forma de trabajo
- Descarga de CV ES/EN

5. Contacto
- Email + WhatsApp visibles
- Mensaje de disponibilidad (empleo + freelance)

### Paginas internas

- `/portfolio/proyectos/[slug]`: caso completo con enfoque en impacto y decisiones tecnicas
- `/portfolio/sobre-mi`: perfil extendido y enlaces profesionales

## 5) Identidad visual y marca

### Logo

- Archivo fuente: `C:\Users\brbec\Documents\Personal\BBPstudio-logo.png`

### Paleta oficial

- Blanco principal (BBP): `#FFFFFF`
- Azul electrico (studio/acento): `#2563EB`
- Negro profundo (fondo principal): `#0D0D0D`
- Gris neutro (texto secundario): `#8A8A8A`

### Reglas de uso

- Fondo oscuro principal para look tech y alto contraste
- Azul solo para acentos (botones, links, detalles)
- Evitar azul como fondo principal si se usa logo blanco

## 6) Datos y flujo de contenido

Fuente de contenido:

- Colecciones Markdown para proyectos ES/EN
- Configuracion central para datos personales/contacto

Flujo:

1. Autor actualiza Markdown
2. Astro genera rutas estaticas
3. Cloudflare Pages publica build

## 7) SEO y discoverability

- Canonical por pagina
- `hreflang` ES/EN
- `sitemap.xml` y `robots.txt`
- Open Graph + Twitter cards
- JSON-LD para `Person` y `WebSite`

## 8) Performance y UX

- JS minimo (islands solo donde aporte)
- Imagenes optimizadas (`webp`/`avif`)
- Lazy loading fuera del hero
- Fuentes optimizadas y carga predecible
- Prioridad mobile-first

## 9) Error handling y resiliencia

- Fallback visual si falta imagen de proyecto
- Enlaces de contacto validados
- 404 consistente para slugs inexistentes
- Redireccion raiz validada en deploy

## 10) Testing y criterios de aceptacion

### Funcional

- `/` redirige correctamente a `/portfolio`
- Selector de idioma cambia rutas y contenido
- Los 3 casos cargan correctamente
- CTA Email y WhatsApp funcionan en desktop/mobile

### Tecnico

- Build Astro sin errores
- Sin links rotos
- Metadatos SEO presentes en rutas principales
- Lighthouse mobile en rango saludable (performance/accesibilidad/SEO)

## 11) Entregables de la implementacion

- Proyecto Astro base listo para Cloudflare Pages
- Sistema de contenido para casos ES/EN
- UI final alineada a marca BBPstudio
- Configuracion de redireccion y SEO tecnico

## 12) Notas de proceso

No se encontro disponible el skill `writing-plans` en el entorno actual.  
Como fallback, la siguiente fase usara este diseno como especificacion base para crear un plan de implementacion ejecutable.
