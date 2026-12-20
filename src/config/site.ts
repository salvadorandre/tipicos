import { statSync } from 'node:fs';
import { resolve } from 'node:path';

const officialLogo = '/images/logo-oficial.png';
const webLogo = '/images/logo-victorias-web.png';
const vectorLogo = '/images/logo-tipicos-victorias.svg';
const officialIcon = '/images/favicon-victorias.png';
const facebookHandle = 'tipicosvictorias';
const phoneNational = '59592159';
const countryCode = '502';
const phoneInternational = `${countryCode}${phoneNational}`;

export const navigation = [
  { href: '/', label: 'Inicio' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/colecciones', label: 'Colecciones' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

function publicFileExists(path: string) {
  return statSync(resolve('public', `.${path}`), { throwIfNoEntry: false })?.isFile() ?? false;
}

export const site = {
  name: "Típicos Victoria's",
  slogan: 'La belleza de nuestras raíces',
  location: 'Comitancillo, San Marcos, Guatemala',
  facebook: `https://facebook.com/${facebookHandle}`,
  messenger: `https://m.me/${facebookHandle}`,
  phone: `${phoneNational.slice(0, 4)} ${phoneNational.slice(4)}`,
  phoneHref: `tel:+${phoneInternational}`,
  whatsapp: phoneInternational,
  email: 'v.coronado3@icloud.com',
  address: '',
  hours: '',
  get logo() {
    // Astro renders the logo path at build time; no request for a missing PNG.
    if (publicFileExists(officialLogo)) return officialLogo;
    return publicFileExists(webLogo) ? webLogo : vectorLogo;
  },
  get favicon() {
    return publicFileExists(officialIcon) ? officialIcon : '/favicon.svg';
  },
  logoAlt: "Típicos Victoria's",
};

export function whatsappUrl(message?: string) {
  return `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export const contactChannels = [
  { kind: 'whatsapp', label: 'WhatsApp', value: `+${countryCode} ${site.phone}`, href: whatsappUrl(), external: true },
  { kind: 'phone', label: 'Teléfono', value: site.phone, href: site.phoneHref, external: false },
  { kind: 'email', label: 'Correo', value: site.email, href: `mailto:${site.email}`, external: false },
  { kind: 'facebook', label: 'Facebook', value: site.name, href: site.facebook, external: true },
  { kind: 'messenger', label: 'Messenger', value: site.name, href: site.messenger, external: true },
] as const;
