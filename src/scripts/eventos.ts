/**
 * Medición (SITIO.md): whatsapp_click, phone_click, form_submit, directions_click,
 * más brochure_download.
 * Los enlaces llevan data-evento="..."; el formulario llama a `registrarEvento`.
 * Solo envía si hay GA4 o Plausible configurado en site.config.
 */
type Ventana = Window & {
  gtag?: (...args: unknown[]) => void;
  plausible?: (evento: string, opciones?: object) => void;
};

export function registrarEvento(nombre: string, datos: Record<string, string> = {}): void {
  const w = window as Ventana;
  if (typeof w.gtag === 'function') w.gtag('event', nombre, datos);
  if (typeof w.plausible === 'function') w.plausible(nombre, { props: datos });
}

document.addEventListener('click', (evento) => {
  const objetivo = (evento.target as Element | null)?.closest<HTMLElement>('[data-evento]');
  if (!objetivo) return;
  registrarEvento(objetivo.dataset.evento!, { ubicacion: objetivo.dataset.ubicacion ?? '' });
});
