export const SITE = {
	url: 'https://bbpstudio.com',
	brand: 'BBPstudio',
	author: 'Bryan Andrés Becerra Paredes',
	displayName: 'Bryan Becerra',
	roleEs: 'Desarrollador Power Platform & .NET',
	roleEn: 'Power Platform & .NET Developer',
	location: 'Santiago, Chile',
};

export const CONTACT = {
	email: 'bbecerra@bbpstudio.com',
	phoneDisplay: '+56 9 4530 7144',
	whatsAppNumber: '56945307144',
};

export const SOCIAL = {
	linkedin: 'https://linkedin.com/in/bryan-becerra-p/',
	github: 'https://github.com/bryanbece',
};

export function getWhatsAppUrl(lang: 'es' | 'en') {
	const message =
		lang === 'es'
			? 'Hola Bryan, vi tu portfolio y quiero conversar sobre un proyecto/oportunidad.'
			: 'Hi Bryan, I saw your portfolio and would like to discuss a project/opportunity.';
	return `https://wa.me/${CONTACT.whatsAppNumber}?text=${encodeURIComponent(message)}`;
}
