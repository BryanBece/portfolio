import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export const GET: APIRoute = async () => {
	const projects = await getCollection('projects');
	const staticRoutes = ['/portfolio/', '/portfolio/sobre-mi/', '/portfolio/en/', '/portfolio/en/about/'];

	const projectRoutes = projects.map((project) =>
		project.data.lang === 'es'
			? `/portfolio/proyectos/${project.data.urlSlug}/`
			: `/portfolio/en/projects/${project.data.urlSlug}/`,
	);

	const routes = [...staticRoutes, ...projectRoutes];
	const lastmod = new Date().toISOString();

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
	.map(
		(route) => `<url>
  <loc>${SITE.url}${route}</loc>
  <lastmod>${lastmod}</lastmod>
  <changefreq>monthly</changefreq>
  <priority>${route === '/portfolio/' ? '1.0' : '0.8'}</priority>
</url>`,
	)
	.join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
