import { site } from '../site.config';

export type Pregunta = { pregunta: string; respuesta: string };

/**
 * Preguntas frecuentes (SITIO.md §9). Las que dependen de un dato sin confirmar
 * se quitan o se recortan; las mismas alimentan el JSON-LD FAQPage.
 */
export function preguntasFrecuentes(): Pregunta[] {
  const p = site.plaza;
  const c = site.contacto;
  const lista: (Pregunta | null)[] = [
    {
      pregunta: '¿Qué tipo de negocios pueden rentar?',
      respuesta: `${p.giros ? capitalizar(p.giros) : 'Comercio, servicios y alimentos'}, entre otros. Revisamos cada giro para cuidar la mezcla de la plaza. Pregúntenos por el suyo.`,
    },
    {
      pregunta: '¿Cuánto mide un local y cuánto cuesta la renta?',
      respuesta:
        'Depende del espacio disponible en ese momento. Escríbanos y le enviamos medidas y condiciones actuales.',
    },
    {
      pregunta: '¿Hay estacionamiento para mis clientes?',
      respuesta: `Sí. La plaza tiene estacionamiento exclusivo para sus clientes${p.estacionamientoDetalle ? `: ${p.estacionamientoDetalle}` : ''}.`,
    },
    p.mantenimiento
      ? { pregunta: '¿Qué incluye el mantenimiento?', respuesta: p.mantenimiento }
      : null,
    p.horarioPlaza
      ? { pregunta: '¿Cuál es el horario de la plaza?', respuesta: p.horarioPlaza }
      : null,
    {
      pregunta: '¿Cómo agendo una visita?',
      respuesta: `Por WhatsApp o con el formulario de esta página.${c.tiempoRespuesta ? ` Le respondemos ${c.tiempoRespuesta}.` : ''}`,
    },
    p.rentanOficinas && p.respuestaOficinas
      ? { pregunta: '¿Rentan oficinas?', respuesta: p.respuestaOficinas }
      : null,
  ];
  return lista.filter((x): x is Pregunta => x !== null);
}

function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
