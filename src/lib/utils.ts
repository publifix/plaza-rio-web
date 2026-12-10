import { site } from '../site.config';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Ruta interna con el `base` del sitio (GitHub Pages sirve bajo /plaza-rio-web). */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

/** Solo dígitos; acepta espacios, guiones y paréntesis. */
export function digitos(valor: string): string {
  return valor.replace(/\D/g, '');
}

/** Enlace de WhatsApp con mensaje prellenado, o '' si no hay número. */
export function whatsappHref(): string {
  const n = digitos(site.contacto.whatsapp);
  if (!n) return '';
  const numero = n.length === 10 ? `52${n}` : n;
  return `https://wa.me/${numero}?text=${encodeURIComponent(site.contacto.mensajeWhatsapp)}`;
}

/** Enlace tel: o '' si no hay teléfono. */
export function telefonoHref(): string {
  const n = digitos(site.contacto.telefono);
  return n ? `tel:+52${n.slice(-10)}` : '';
}

/** 2291234567 → 229 123 4567 */
export function formatoTelefono(valor: string): string {
  const n = digitos(valor).slice(-10);
  return n.length === 10 ? `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}` : valor;
}

/** Cifras con separador de miles (BRAND.md). */
export function cifra(n: number): string {
  return new Intl.NumberFormat('es-MX').format(n);
}

export const direccionCompleta = `${site.direccion.calle}, ${site.direccion.colonia}, ${site.direccion.cp} ${site.direccion.ciudad}, ${site.direccion.estadoCorto}`;

export const comoLlegarHref = `https://www.google.com/maps/dir/?api=1&destination=${site.direccion.lat},${site.direccion.lng}`;
