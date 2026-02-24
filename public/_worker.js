export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		const host = url.hostname.toLowerCase();
		let shouldRedirect = false;

		if (host === 'www.bbpstudio.com') {
			url.hostname = 'bbpstudio.com';
			shouldRedirect = true;
		}

		if (url.protocol !== 'https:') {
			url.protocol = 'https:';
			shouldRedirect = true;
		}

		if (url.hostname === 'bbpstudio.com') {
			const needsSlash =
				url.pathname === '/portfolio' ||
				url.pathname === '/portfolio/en' ||
				url.pathname === '/portfolio/sobre-mi' ||
				url.pathname === '/portfolio/en/about' ||
				/^\/portfolio\/proyectos\/[^/]+$/.test(url.pathname) ||
				/^\/portfolio\/en\/projects\/[^/]+$/.test(url.pathname);

			if (needsSlash) {
				url.pathname = `${url.pathname}/`;
				shouldRedirect = true;
			}

			if (url.pathname === '/') {
				url.pathname = '/portfolio/';
				shouldRedirect = true;
			}
		}

		if (shouldRedirect) {
			return Response.redirect(url.toString(), 301);
		}

		return env.ASSETS.fetch(request);
	},
};
